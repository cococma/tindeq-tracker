-- A planned item is "done" when something real fulfils it: a journal entry
-- (logged straight from the plan with one click) or a Tindeq session captured
-- from the plan. Deleting that record un-does the item, so state never goes stale.

ALTER TABLE planned_items
    ADD COLUMN IF NOT EXISTS journal_entry_id INTEGER REFERENCES journal_entries(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS session_id       INTEGER REFERENCES sessions(id)        ON DELETE SET NULL;

-- Hangboard work done without the Tindeq (or logged from the plan) needs a
-- journal type of its own. Widens the allowed set; existing rows are unaffected.
ALTER TABLE journal_entries DROP CONSTRAINT IF EXISTS journal_entries_entry_type_check;
ALTER TABLE journal_entries ADD CONSTRAINT journal_entries_entry_type_check
    CHECK (entry_type IN ('climbing', 'workout', 'note', 'hangboard'));
