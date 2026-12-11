-- what product cost less than $20?
SELECT * FROM`products`WHERE`price`<100;
--what's in one categpry?use the id you worte down
SELECT name, price FROM products WHERE category_id = 1;
--what are all the proctuct, A to Z?
SELECT * FROM products ORDER BY name ASC;
--what are your tree cheapest products?
SELECT * FROM products ORDER BY price ASC LIMIT 3;
--what is the most expensive product in one category?
SELECT * FROM`products`WHERE`price`<2500;