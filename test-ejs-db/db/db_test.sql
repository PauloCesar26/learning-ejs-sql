create database db_test;
use db_test;

create table infoDB(
id int not null auto_increment,
url_banner varchar(250) not null,
title varchar(30) not null,
descriptionContent varchar(200),
primary key(id)
);

ALTER TABLE infoDB CHANGE COLUMN descripition descriptionContent varchar(200) not null;

SELECT * FROM infoDB;
SELECT url_banner FROM infoDB;

INSERT INTO infoDB (url_banner, title, descriptionContent) VALUES 
('img/QG.png', 'Firt test', 'Making first test of db with node.js and ejs');

INSERT INTO infoDB (url_banner, title, descriptionContent) VALUES 
('img/QG2.png', 'Second test', 'Making first test of db with node.js and ejs');

DELETE FROM infoDB WHERE id = 1;
