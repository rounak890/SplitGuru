
forward_sql = """
CREATE OR REPLACE VIEW expense_summary AS
SELECT
    e.id AS expense_id,
    e.description,
    e.total_amount,
    g.group_name,
    e.category,
    e.expense_date
FROM expenses e
JOIN groups g ON e.group_id = g.id;
"""

reverse_sql = """
DROP VIEW IF EXISTS expense_summary;
"""