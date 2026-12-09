//! A bound on how many documents a sandbox runs at once.

use super::{CancelToken, Error};
use std::num::NonZeroUsize;
use std::sync::{Arc, Condvar, Mutex, PoisonError};
use std::time::{Duration, Instant};

/// How often a waiting open checks its cancel token, which no slot being freed would wake it for.
const CANCEL_POLL: Duration = Duration::from_millis(10);

/// The documents open in one sandbox, and how many may be.
pub(super) struct Slots {
    max: usize,
    open: Mutex<usize>,
    freed: Condvar,
}

/// One open document's place among its sandbox's [`Slots`], given back when it is dropped.
pub(super) struct Slot(Arc<Slots>);

impl Slots {
    pub(super) fn new(max: NonZeroUsize) -> Arc<Self> {
        Arc::new(Self {
            max: max.get(),
            open: Mutex::new(0),
            freed: Condvar::new(),
        })
    }

    /// Takes a slot, waiting while all are taken, until `deadline` or until `cancel` is
    /// triggered.
    ///
    /// # Errors
    ///
    /// Returns [`Error::Timeout`] past the deadline and [`Error::Cancelled`] once cancelled.
    pub(super) fn take(
        self: &Arc<Self>,
        deadline: Option<Instant>,
        cancel: &CancelToken,
    ) -> Result<Slot, Error> {
        // The count is only ever incremented or decremented under the lock, so a panic elsewhere
        // cannot leave it inconsistent.
        let mut open = self.open.lock().unwrap_or_else(PoisonError::into_inner);
        while *open >= self.max {
            if cancel.is_cancelled() {
                return Err(Error::Cancelled);
            }
            let wait = match deadline {
                Some(deadline) => deadline
                    .checked_duration_since(Instant::now())
                    .filter(|left| !left.is_zero())
                    .ok_or(Error::Timeout)?
                    .min(CANCEL_POLL),
                None => CANCEL_POLL,
            };
            (open, _) = self
                .freed
                .wait_timeout(open, wait)
                .unwrap_or_else(PoisonError::into_inner);
        }
        *open += 1;
        Ok(Slot(Arc::clone(self)))
    }
}

impl Drop for Slot {
    fn drop(&mut self) {
        let mut open = self.0.open.lock().unwrap_or_else(PoisonError::into_inner);
        *open = open.saturating_sub(1);
        self.0.freed.notify_one();
    }
}
