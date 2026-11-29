-- A sample graded problem for trying out Run and Submit. Safe to run again.
INSERT INTO problems (slug, title, description_md, difficulty, time_limit_ms)
VALUES ('sum-of-two-numbers', 'Sum of Two Numbers',
'Read two whole numbers and print their sum.

### Input

One line with two integers `a` and `b`, separated by a space (-2,000,000,000 ≤ a, b ≤ 2,000,000,000).

### Output

One line with `a + b`.

### Example

Input:

```
2 3
```

Output:

```
5
```

Watch out: the answer can be bigger than a 32-bit `int` can hold.',
        'easy', 2000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO problem_test_cases (problem_id, position, input, expected_output, is_sample)
SELECT p.id, t.position, t.input, t.expected_output, t.is_sample
FROM problems p
CROSS JOIN (VALUES
    (1, E'2 3\n', E'5\n', TRUE),
    (2, E'10 -4\n', E'6\n', TRUE),
    (3, E'0 0\n', E'0\n', FALSE),
    (4, E'-7 -8\n', E'-15\n', FALSE),
    (5, E'1000000 2000000\n', E'3000000\n', FALSE),
    (6, E'2000000000 2000000000\n', E'4000000000\n', FALSE)
) AS t(position, input, expected_output, is_sample)
WHERE p.slug = 'sum-of-two-numbers'
ON CONFLICT (problem_id, position) DO NOTHING;
