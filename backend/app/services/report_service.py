def status_counts(rows):
    return {status: sum(1 for row in rows if row.status == status) for status in {row.status for row in rows}}
