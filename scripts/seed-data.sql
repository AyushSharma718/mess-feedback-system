-- Insert sample feedback data
INSERT INTO feedback (student_id, meal_type, rating, feedback_text, created_at) VALUES
('ST001', 'lunch', 5, 'Excellent food quality today! The dal was perfectly cooked.', NOW() - INTERVAL '2 minutes'),
('ST045', 'breakfast', 3, 'Food was cold, needs improvement. Coffee was good though.', NOW() - INTERVAL '15 minutes'),
('ST123', 'dinner', 4, 'Good variety, loved the dessert. Main course could be better.', NOW() - INTERVAL '1 hour'),
('ST089', 'lunch', 2, 'Too salty, portion size small. Not satisfied with today''s meal.', NOW() - INTERVAL '2 hours'),
('ST156', 'breakfast', 4, 'Fresh fruits were great! Bread could be warmer.', NOW() - INTERVAL '3 hours'),
('ST234', 'dinner', 5, 'Amazing biryani today! Best meal this week.', NOW() - INTERVAL '1 day'),
('ST078', 'lunch', 3, 'Average taste, but good quantity. Service was quick.', NOW() - INTERVAL '1 day'),
('ST145', 'breakfast', 4, 'Healthy options available. Loved the oats and fruits.', NOW() - INTERVAL '2 days');

-- Insert sample issues data
INSERT INTO issues (student_id, issue_type, priority, description, status, created_at) VALUES
('ST067', 'food-quality', 'high', 'Found hair in the food during lunch. This is unacceptable.', 'open', NOW() - INTERVAL '30 minutes'),
('ST198', 'hygiene', 'medium', 'Tables were not properly cleaned. Sticky surfaces noticed.', 'in-progress', NOW() - INTERVAL '1 hour'),
('ST234', 'service', 'low', 'Long queue during dinner time. Need better crowd management.', 'resolved', NOW() - INTERVAL '3 hours'),
('ST145', 'facility', 'medium', 'Air conditioning not working properly in dining hall.', 'open', NOW() - INTERVAL '5 hours'),
('ST089', 'food-quality', 'high', 'Food poisoning symptoms after yesterday''s dinner.', 'in-progress', NOW() - INTERVAL '1 day');
