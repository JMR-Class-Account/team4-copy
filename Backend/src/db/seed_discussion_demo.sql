INSERT INTO problems (slug, title, description_md, difficulty)
VALUES ('discussion-demo-two-sum', 'Two Sum',
        'Given a list of integers and a target, find two distinct positions whose values add up to the target.',
        'easy')
ON CONFLICT (slug) DO NOTHING;
