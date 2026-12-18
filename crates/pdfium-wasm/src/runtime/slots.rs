//! A bound on how many documents a sandbox runs at once.

use super::{CancelToken, Error};
use parking_lot::{Condvar, Mutex};
use std::num::NonZeroUsize;
use std::sync::Arc;
use std::time::Duration;

/// Cancelling does not wake waiters, so a waiter checks its token this often.
const CANCEL_POLL: Duration = Duration::from_millis(50);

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

    /// Takes a slot, waiting while all are taken, until `cancel` is triggered.
    ///
    /// # Errors
    ///
    /// Returns [`Error::Cancelled`] once cancelled.
    pub(super) fn take(self: &Arc<Self>, cancel: &CancelToken) -> Result<Slot, Error> {
        // The lock does not poison: the count is only ever incremented or decremented under it,
        // so a panic elsewhere cannot leave it inconsistent.
        let mut open = self.open.lock();
        while *open >= self.max {
            if cancel.is_cancelled() {
                return Err(Error::Cancelled);
            }
            self.freed.wait_for(&mut open, CANCEL_POLL);
        }
        *open += 1;
        Ok(Slot(Arc::clone(self)))
    }
}

impl Drop for Slot {
    fn drop(&mut self) {
        let mut open = self.0.open.lock();
        *open -= 1;
        self.0.freed.notify_one();
    }
}
