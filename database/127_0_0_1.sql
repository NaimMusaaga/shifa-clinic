-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 11, 2026 at 02:26 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `clinic_db`
--
CREATE DATABASE IF NOT EXISTS `clinic_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `clinic_db`;

-- --------------------------------------------------------

--
-- Table structure for table `appointments`
--

CREATE TABLE `appointments` (
  `appointment_id` int(11) NOT NULL,
  `doctor_id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `appointment_date` date NOT NULL,
  `appointment_time` time NOT NULL,
  `status` enum('pending','confirmed','cancelled') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `doctors`
--

CREATE TABLE `doctors` (
  `doctor_id` int(11) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `specialization` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `doctor_working_hours`
--

CREATE TABLE `doctor_working_hours` (
  `work_id` int(11) NOT NULL,
  `doctor_id` int(11) NOT NULL,
  `day_of_week` enum('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday') NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `patients`
--

CREATE TABLE `patients` (
  `patient_id` int(11) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `appointments`
--
ALTER TABLE `appointments`
  ADD PRIMARY KEY (`appointment_id`),
  ADD KEY `doctor_id` (`doctor_id`),
  ADD KEY `patient_id` (`patient_id`);

--
-- Indexes for table `doctors`
--
ALTER TABLE `doctors`
  ADD PRIMARY KEY (`doctor_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `doctor_working_hours`
--
ALTER TABLE `doctor_working_hours`
  ADD PRIMARY KEY (`work_id`),
  ADD KEY `doctor_id` (`doctor_id`);

--
-- Indexes for table `patients`
--
ALTER TABLE `patients`
  ADD PRIMARY KEY (`patient_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `appointments`
--
ALTER TABLE `appointments`
  MODIFY `appointment_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `doctors`
--
ALTER TABLE `doctors`
  MODIFY `doctor_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `doctor_working_hours`
--
ALTER TABLE `doctor_working_hours`
  MODIFY `work_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `patients`
--
ALTER TABLE `patients`
  MODIFY `patient_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `appointments`
--
ALTER TABLE `appointments`
  ADD CONSTRAINT `appointments_ibfk_1` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`doctor_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `appointments_ibfk_2` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`patient_id`) ON DELETE CASCADE;

--
-- Constraints for table `doctor_working_hours`
--
ALTER TABLE `doctor_working_hours`
  ADD CONSTRAINT `doctor_working_hours_ibfk_1` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`doctor_id`) ON DELETE CASCADE;
--
-- Database: `drug_project`
--
CREATE DATABASE IF NOT EXISTS `drug_project` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `drug_project`;

-- --------------------------------------------------------

--
-- Table structure for table `history`
--

CREATE TABLE `history` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `drug_name` varchar(255) NOT NULL,
  `searched_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `history`
--

INSERT INTO `history` (`id`, `user_id`, `drug_name`, `searched_at`) VALUES
(1, 1, 'PARACETAMOL', '2026-02-08 17:54:47'),
(2, 1, 'PARACETAMOL, IBUPROFEN', '2026-02-08 19:44:21'),
(3, 3, 'PARACETAMOL', '2026-04-27 15:01:43');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `password`) VALUES
(1, 'naimm2003musa@gmail.com', '$2y$10$KovGvGVWt6EvzyOGihizT.C43RrFGZ5vwvODKVxotMxBCBibCoWRy'),
(2, 'naimm20035musa@gmail.com', '$2y$10$.PZY/pap5lYlCUQ3nu8V0.4SZZmIKTpRw4kxk8FOTIjDAGe8mcFGO'),
(3, 'naimm20033musa@gmail.com', '$2y$10$oNGWF80QlxmYbH2I3A1vh.xVf9d6FjzGP4neiz2.MOkyX6L577RJe');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `history`
--
ALTER TABLE `history`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `history`
--
ALTER TABLE `history`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `history`
--
ALTER TABLE `history`
  ADD CONSTRAINT `history_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
--
-- Database: `kids_platform`
--
CREATE DATABASE IF NOT EXISTS `kids_platform` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `kids_platform`;

-- --------------------------------------------------------

--
-- Table structure for table `agegroups`
--

CREATE TABLE `agegroups` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `min_age` int(11) NOT NULL,
  `max_age` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `agegroups`
--

INSERT INTO `agegroups` (`id`, `name`, `min_age`, `max_age`) VALUES
(1, 'Toddlers', 0, 3),
(2, 'Preschool', 4, 6),
(3, 'Kids', 7, 12);

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`) VALUES
(1, 'Education'),
(2, 'Music'),
(3, 'Storytime');

-- --------------------------------------------------------

--
-- Table structure for table `stories`
--

CREATE TABLE `stories` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `thumbnail_url` varchar(255) DEFAULT NULL,
  `video_url` varchar(255) DEFAULT NULL,
  `duration` varchar(20) DEFAULT '05:00',
  `author` varchar(100) DEFAULT 'حكواتي القصص',
  `audio_path` varchar(255) DEFAULT NULL,
  `file_path` varchar(255) DEFAULT NULL,
  `content` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `stories`
--

INSERT INTO `stories` (`id`, `title`, `thumbnail_url`, `video_url`, `duration`, `author`, `audio_path`, `file_path`, `content`) VALUES
(1, 'قصة الأرنب والسلحفاة', 'https://img.youtube.com/vi/V8s2M-1n2p0/hqdefault.jpg', 'https://www.youtube.com/watch?v=V8s2M-1n2p0', '05:00', 'حكواتي القصص', 'test.mp3', NULL, NULL),
(2, 'رحلة في عالم البحار', 'https://img.youtube.com/vi/X8H9S-9jM0k/hqdefault.jpg', 'https://www.youtube.com/watch?v=X8H9S-9jM0k', '05:00', 'حكواتي القصص', NULL, NULL, NULL),
(3, 'msw023 01 daelayama alshafii ay 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_01_daelayama_alshafii_ay_64kb.mp3', NULL, NULL),
(4, 'msw023 03 surleau maupassant nad 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_03_surleau_maupassant_nad_64kb.mp3', NULL, NULL),
(5, 'msw023 04 verfeinertebegriffe moeser loa 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_04_verfeinertebegriffe_moeser_loa_64kb.mp3', NULL, NULL),
(6, 'msw023 05 asatana carducci le 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_05_asatana_carducci_le_64kb.mp3', NULL, NULL),
(7, 'msw023 06 caffettierefisolofo belli le 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_06_caffettierefisolofo_belli_le_64kb.mp3', NULL, NULL),
(8, 'msw023 07 damigellascalot novellino le 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_07_damigellascalot_novellino_le_64kb.mp3', NULL, NULL),
(9, 'msw023 08 sifossifoco ceccoangiolieri le 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_08_sifossifoco_ceccoangiolieri_le_64kb.mp3', NULL, NULL),
(10, 'msw023 09 carmenquintum catullus le 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_09_carmenquintum_catullus_le_64kb.mp3', NULL, NULL),
(11, 'msw023 10 carmenundecimum horatius le 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_10_carmenundecimum_horatius_le_64kb.mp3', NULL, NULL),
(12, 'msw023 11 stabatmater jacoponedatodi le 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_11_stabatmater_jacoponedatodi_le_64kb.mp3', NULL, NULL),
(13, 'msw023 12 nosueden lentz ss 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_12_nosueden_lentz_ss_64kb.mp3', NULL, NULL),
(14, 'msw023 13 paweligawel fredro pn81 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_13_paweligawel_fredro_pn81_64kb.mp3', NULL, NULL),
(15, 'msw023 14 sachem sienkiewicz pn81 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_14_sachem_sienkiewicz_pn81_64kb.mp3', NULL, NULL),
(16, 'msw023 15 testament slowacki pn81 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_15_testament_slowacki_pn81_64kb.mp3', NULL, NULL),
(17, 'msw023 16 wladcaczasu lange bw 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_16_wladcaczasu_lange_bw_64kb.mp3', NULL, NULL),
(18, 'msw023 17 wspomnienie sienkiewicz pn81 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_17_wspomnienie_sienkiewicz_pn81_64kb.mp3', NULL, NULL),
(19, 'msw023 18 njenijadi radicevic kz 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_18_njenijadi_radicevic_kz_64kb.mp3', NULL, NULL),
(20, 'msw023 19 curiosidades dario hi 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_19_curiosidades_dario_hi_64kb.mp3', NULL, NULL),
(21, 'msw023 20 segundotrilce vallejo hi 64kb', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'msw023_20_segundotrilce_vallejo_hi_64kb.mp3', NULL, NULL),
(22, 'test', 'https://via.placeholder.com/300', NULL, '05:00', 'حكواتي القصص', 'test.mp3', NULL, NULL),
(23, '123', NULL, NULL, '05:00', 'حكواتي القصص', NULL, 'uploads\\1777984625584.mp3', '123');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `age` int(11) NOT NULL,
  `parent_email` varchar(155) NOT NULL,
  `parent_password` varchar(255) DEFAULT NULL,
  `age_group_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `username` varchar(255) NOT NULL,
  `role` varchar(20) DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `age`, `parent_email`, `parent_password`, `age_group_id`, `created_at`, `username`, `role`) VALUES
(1, 'Naim', 23, '', NULL, NULL, '2026-04-24 20:58:32', '', 'user'),
(2, 'Naim', 0, 'naim@test.com', '$2b$10$qVzdFqx/JVy06dj/HdObVOz.ZsezsMD0wHq2M7RRDDzOZPqKFazGS', NULL, '2026-05-01 14:30:10', 'Naim', 'user'),
(3, 'NAIM mousa', 0, 'naimm2003musa@gmail.com', '$2b$10$WO7bEZ.jGb658Ri2x0HezOI5zrDFomL8sHkSjFHXxxcvT/O6c8HOG', NULL, '2026-05-02 14:41:21', 'NAIM mousa', 'user');

-- --------------------------------------------------------

--
-- Table structure for table `videos`
--

CREATE TABLE `videos` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `url` varchar(500) NOT NULL,
  `category_id` int(11) DEFAULT NULL,
  `age_group_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `agegroup_id` int(11) DEFAULT NULL,
  `thumbnail_url` varchar(255) DEFAULT NULL,
  `video_url` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `videos`
--

INSERT INTO `videos` (`id`, `title`, `url`, `category_id`, `age_group_id`, `created_at`, `agegroup_id`, `thumbnail_url`, `video_url`) VALUES
(2, 'Math for Kids', 'https://video.link/math', 1, 3, '2026-03-26 19:25:18', NULL, 'https://i.ytimg.com/vi/q_wIeX6Bv84/hqdefault.jpg', 'https://www.youtube.com/watch?v=q_wIeX6Bv84'),
(3, 'The Hungry Caterpillar', 'https://video.link/story', 3, 2, '2026-03-26 19:25:18', NULL, 'https://i.ytimg.com/vi/q_wIeX6Bv84/hqdefault.jpg', 'https://www.youtube.com/watch?v=q_wIeX6Bv84'),
(4, 'تجربة فيديو جديد', 'https://youtube.com/test', 1, 1, '2026-05-01 14:40:26', NULL, NULL, NULL),
(6, 'عد الأرقام 1-10', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/R0n9y4Gq5Ew/hqdefault.jpg', 'https://www.youtube.com/watch?v=R0n9y4Gq5Ew'),
(7, 'أصوات الحيوانات في المزرعة', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/6z-8yq21hK4/hqdefault.jpg', 'https://www.youtube.com/watch?v=6z-8yq21hK4'),
(8, 'الأشكال الهندسية الأساسية', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/4m-o1fC0kE4/hqdefault.jpg', 'https://www.youtube.com/watch?v=4m-o1fC0kE4'),
(9, 'الفواكه والخضروات', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/cQYx90i9oYo/hqdefault.jpg', 'https://www.youtube.com/watch?v=cQYx90i9oYo'),
(10, 'أيام الأسبوع بالعربي', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/m-h-S4tT2qg/hqdefault.jpg', 'https://www.youtube.com/watch?v=m-h-S4tT2qg'),
(11, 'الحروف الأبجدية للأطفال', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/5g0v3uY9J1g/hqdefault.jpg', 'https://www.youtube.com/watch?v=5g0v3uY9J1g'),
(12, 'التعرف على الكواكب', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/XqZsoesa55w/hqdefault.jpg', 'https://www.youtube.com/watch?v=XqZsoesa55w'),
(13, 'قصة الأرنب والسلحفاة', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/V8s2M-1n2p0/hqdefault.jpg', 'https://www.youtube.com/watch?v=V8s2M-1n2p0'),
(14, 'رحلة في عالم البحار', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/X8H9S-9jM0k/hqdefault.jpg', 'https://www.youtube.com/watch?v=X8H9S-9jM0k'),
(15, 'التعرف على المهن', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/z0g7K-9M8kL/hqdefault.jpg', 'https://www.youtube.com/watch?v=z0g7K-9M8kL'),
(16, 'كيف نغسل أسناننا؟', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/K9v9J7s8L4k/hqdefault.jpg', 'https://www.youtube.com/watch?v=K9v9J7s8L4k'),
(17, 'أسماء العائلة', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/o5l7K-0P9hG/hqdefault.jpg', 'https://www.youtube.com/watch?v=o5l7K-0P9hG'),
(18, 'التعرف على المواصلات', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/y7h8G-6F5dE/hqdefault.jpg', 'https://www.youtube.com/watch?v=y7h8G-6F5dE'),
(19, 'أغاني الأطفال الممتعة', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/h5g6F-4D3sA/hqdefault.jpg', 'https://www.youtube.com/watch?v=h5g6F-4D3sA'),
(20, 'حكاية قبل النوم', '', NULL, NULL, '2026-05-03 14:00:30', NULL, 'https://img.youtube.com/vi/w2q1A-8S9dF/hqdefault.jpg', 'https://www.youtube.com/watch?v=w2q1A-8S9dF');

-- --------------------------------------------------------

--
-- Table structure for table `watchhistory`
--

CREATE TABLE `watchhistory` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `video_id` int(11) DEFAULT NULL,
  `watched_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `agegroups`
--
ALTER TABLE `agegroups`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `stories`
--
ALTER TABLE `stories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD KEY `age_group_id` (`age_group_id`);

--
-- Indexes for table `videos`
--
ALTER TABLE `videos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `age_group_id` (`age_group_id`),
  ADD KEY `fk_category` (`category_id`);

--
-- Indexes for table `watchhistory`
--
ALTER TABLE `watchhistory`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `video_id` (`video_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `agegroups`
--
ALTER TABLE `agegroups`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `stories`
--
ALTER TABLE `stories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `videos`
--
ALTER TABLE `videos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT for table `watchhistory`
--
ALTER TABLE `watchhistory`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`age_group_id`) REFERENCES `agegroups` (`id`);

--
-- Constraints for table `videos`
--
ALTER TABLE `videos`
  ADD CONSTRAINT `fk_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `videos_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`),
  ADD CONSTRAINT `videos_ibfk_2` FOREIGN KEY (`age_group_id`) REFERENCES `agegroups` (`id`);

--
-- Constraints for table `watchhistory`
--
ALTER TABLE `watchhistory`
  ADD CONSTRAINT `watchhistory_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `watchhistory_ibfk_2` FOREIGN KEY (`video_id`) REFERENCES `videos` (`id`) ON DELETE CASCADE;
--
-- Database: `phpmyadmin`
--
CREATE DATABASE IF NOT EXISTS `phpmyadmin` DEFAULT CHARACTER SET utf8 COLLATE utf8_bin;
USE `phpmyadmin`;

-- --------------------------------------------------------

--
-- Table structure for table `pma__bookmark`
--

CREATE TABLE `pma__bookmark` (
  `id` int(10) UNSIGNED NOT NULL,
  `dbase` varchar(255) NOT NULL DEFAULT '',
  `user` varchar(255) NOT NULL DEFAULT '',
  `label` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL DEFAULT '',
  `query` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Bookmarks';

-- --------------------------------------------------------

--
-- Table structure for table `pma__central_columns`
--

CREATE TABLE `pma__central_columns` (
  `db_name` varchar(64) NOT NULL,
  `col_name` varchar(64) NOT NULL,
  `col_type` varchar(64) NOT NULL,
  `col_length` text DEFAULT NULL,
  `col_collation` varchar(64) NOT NULL,
  `col_isNull` tinyint(1) NOT NULL,
  `col_extra` varchar(255) DEFAULT '',
  `col_default` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Central list of columns';

-- --------------------------------------------------------

--
-- Table structure for table `pma__column_info`
--

CREATE TABLE `pma__column_info` (
  `id` int(5) UNSIGNED NOT NULL,
  `db_name` varchar(64) NOT NULL DEFAULT '',
  `table_name` varchar(64) NOT NULL DEFAULT '',
  `column_name` varchar(64) NOT NULL DEFAULT '',
  `comment` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL DEFAULT '',
  `mimetype` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL DEFAULT '',
  `transformation` varchar(255) NOT NULL DEFAULT '',
  `transformation_options` varchar(255) NOT NULL DEFAULT '',
  `input_transformation` varchar(255) NOT NULL DEFAULT '',
  `input_transformation_options` varchar(255) NOT NULL DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Column information for phpMyAdmin';

-- --------------------------------------------------------

--
-- Table structure for table `pma__designer_settings`
--

CREATE TABLE `pma__designer_settings` (
  `username` varchar(64) NOT NULL,
  `settings_data` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Settings related to Designer';

--
-- Dumping data for table `pma__designer_settings`
--

INSERT INTO `pma__designer_settings` (`username`, `settings_data`) VALUES
('root', '{\"angular_direct\":\"direct\",\"snap_to_grid\":\"off\",\"relation_lines\":\"true\"}');

-- --------------------------------------------------------

--
-- Table structure for table `pma__export_templates`
--

CREATE TABLE `pma__export_templates` (
  `id` int(5) UNSIGNED NOT NULL,
  `username` varchar(64) NOT NULL,
  `export_type` varchar(10) NOT NULL,
  `template_name` varchar(64) NOT NULL,
  `template_data` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Saved export templates';

-- --------------------------------------------------------

--
-- Table structure for table `pma__favorite`
--

CREATE TABLE `pma__favorite` (
  `username` varchar(64) NOT NULL,
  `tables` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Favorite tables';

-- --------------------------------------------------------

--
-- Table structure for table `pma__history`
--

CREATE TABLE `pma__history` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `username` varchar(64) NOT NULL DEFAULT '',
  `db` varchar(64) NOT NULL DEFAULT '',
  `table` varchar(64) NOT NULL DEFAULT '',
  `timevalue` timestamp NOT NULL DEFAULT current_timestamp(),
  `sqlquery` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='SQL history for phpMyAdmin';

-- --------------------------------------------------------

--
-- Table structure for table `pma__navigationhiding`
--

CREATE TABLE `pma__navigationhiding` (
  `username` varchar(64) NOT NULL,
  `item_name` varchar(64) NOT NULL,
  `item_type` varchar(64) NOT NULL,
  `db_name` varchar(64) NOT NULL,
  `table_name` varchar(64) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Hidden items of navigation tree';

-- --------------------------------------------------------

--
-- Table structure for table `pma__pdf_pages`
--

CREATE TABLE `pma__pdf_pages` (
  `db_name` varchar(64) NOT NULL DEFAULT '',
  `page_nr` int(10) UNSIGNED NOT NULL,
  `page_descr` varchar(50) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='PDF relation pages for phpMyAdmin';

-- --------------------------------------------------------

--
-- Table structure for table `pma__recent`
--

CREATE TABLE `pma__recent` (
  `username` varchar(64) NOT NULL,
  `tables` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Recently accessed tables';

--
-- Dumping data for table `pma__recent`
--

INSERT INTO `pma__recent` (`username`, `tables`) VALUES
('root', '[{\"db\":\"clinic_db\",\"table\":\"patients\"},{\"db\":\"kids_platform\",\"table\":\"videos\"},{\"db\":\"kids_platform\",\"table\":\"users\"},{\"db\":\"kids_platform\",\"table\":\"stories\"},{\"db\":\"kids_platform\",\"table\":\"watchhistory\"},{\"db\":\"clinic_db\",\"table\":\"appointments\"},{\"db\":\"clinic_db\",\"table\":\"doctors\"},{\"db\":\"kids_platform\",\"table\":\"agegroups\"}]');

-- --------------------------------------------------------

--
-- Table structure for table `pma__relation`
--

CREATE TABLE `pma__relation` (
  `master_db` varchar(64) NOT NULL DEFAULT '',
  `master_table` varchar(64) NOT NULL DEFAULT '',
  `master_field` varchar(64) NOT NULL DEFAULT '',
  `foreign_db` varchar(64) NOT NULL DEFAULT '',
  `foreign_table` varchar(64) NOT NULL DEFAULT '',
  `foreign_field` varchar(64) NOT NULL DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Relation table';

-- --------------------------------------------------------

--
-- Table structure for table `pma__savedsearches`
--

CREATE TABLE `pma__savedsearches` (
  `id` int(5) UNSIGNED NOT NULL,
  `username` varchar(64) NOT NULL DEFAULT '',
  `db_name` varchar(64) NOT NULL DEFAULT '',
  `search_name` varchar(64) NOT NULL DEFAULT '',
  `search_data` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Saved searches';

-- --------------------------------------------------------

--
-- Table structure for table `pma__table_coords`
--

CREATE TABLE `pma__table_coords` (
  `db_name` varchar(64) NOT NULL DEFAULT '',
  `table_name` varchar(64) NOT NULL DEFAULT '',
  `pdf_page_number` int(11) NOT NULL DEFAULT 0,
  `x` float UNSIGNED NOT NULL DEFAULT 0,
  `y` float UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Table coordinates for phpMyAdmin PDF output';

-- --------------------------------------------------------

--
-- Table structure for table `pma__table_info`
--

CREATE TABLE `pma__table_info` (
  `db_name` varchar(64) NOT NULL DEFAULT '',
  `table_name` varchar(64) NOT NULL DEFAULT '',
  `display_field` varchar(64) NOT NULL DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Table information for phpMyAdmin';

-- --------------------------------------------------------

--
-- Table structure for table `pma__table_uiprefs`
--

CREATE TABLE `pma__table_uiprefs` (
  `username` varchar(64) NOT NULL,
  `db_name` varchar(64) NOT NULL,
  `table_name` varchar(64) NOT NULL,
  `prefs` text NOT NULL,
  `last_update` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Tables'' UI preferences';

--
-- Dumping data for table `pma__table_uiprefs`
--

INSERT INTO `pma__table_uiprefs` (`username`, `db_name`, `table_name`, `prefs`, `last_update`) VALUES
('root', 'kids_platform', 'users', '{\"sorted_col\":\"`users`.`parent_email` DESC\",\"CREATE_TIME\":\"2026-05-04 18:30:54\",\"col_order\":[0,1,2,3,4,5,6,7,8],\"col_visib\":[1,1,1,1,1,1,1,1,1]}', '2026-05-04 15:38:17');

-- --------------------------------------------------------

--
-- Table structure for table `pma__tracking`
--

CREATE TABLE `pma__tracking` (
  `db_name` varchar(64) NOT NULL,
  `table_name` varchar(64) NOT NULL,
  `version` int(10) UNSIGNED NOT NULL,
  `date_created` datetime NOT NULL,
  `date_updated` datetime NOT NULL,
  `schema_snapshot` text NOT NULL,
  `schema_sql` text DEFAULT NULL,
  `data_sql` longtext DEFAULT NULL,
  `tracking` set('UPDATE','REPLACE','INSERT','DELETE','TRUNCATE','CREATE DATABASE','ALTER DATABASE','DROP DATABASE','CREATE TABLE','ALTER TABLE','RENAME TABLE','DROP TABLE','CREATE INDEX','DROP INDEX','CREATE VIEW','ALTER VIEW','DROP VIEW') DEFAULT NULL,
  `tracking_active` int(1) UNSIGNED NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Database changes tracking for phpMyAdmin';

-- --------------------------------------------------------

--
-- Table structure for table `pma__userconfig`
--

CREATE TABLE `pma__userconfig` (
  `username` varchar(64) NOT NULL,
  `timevalue` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `config_data` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='User preferences storage for phpMyAdmin';

--
-- Dumping data for table `pma__userconfig`
--

INSERT INTO `pma__userconfig` (`username`, `timevalue`, `config_data`) VALUES
('root', '2026-05-11 12:15:25', '{\"Console\\/Mode\":\"collapse\",\"lang\":\"en_GB\",\"NavigationWidth\":339}');

-- --------------------------------------------------------

--
-- Table structure for table `pma__usergroups`
--

CREATE TABLE `pma__usergroups` (
  `usergroup` varchar(64) NOT NULL,
  `tab` varchar(64) NOT NULL,
  `allowed` enum('Y','N') NOT NULL DEFAULT 'N'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='User groups with configured menu items';

-- --------------------------------------------------------

--
-- Table structure for table `pma__users`
--

CREATE TABLE `pma__users` (
  `username` varchar(64) NOT NULL,
  `usergroup` varchar(64) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='Users and their assignments to user groups';

--
-- Indexes for dumped tables
--

--
-- Indexes for table `pma__bookmark`
--
ALTER TABLE `pma__bookmark`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pma__central_columns`
--
ALTER TABLE `pma__central_columns`
  ADD PRIMARY KEY (`db_name`,`col_name`);

--
-- Indexes for table `pma__column_info`
--
ALTER TABLE `pma__column_info`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `db_name` (`db_name`,`table_name`,`column_name`);

--
-- Indexes for table `pma__designer_settings`
--
ALTER TABLE `pma__designer_settings`
  ADD PRIMARY KEY (`username`);

--
-- Indexes for table `pma__export_templates`
--
ALTER TABLE `pma__export_templates`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `u_user_type_template` (`username`,`export_type`,`template_name`);

--
-- Indexes for table `pma__favorite`
--
ALTER TABLE `pma__favorite`
  ADD PRIMARY KEY (`username`);

--
-- Indexes for table `pma__history`
--
ALTER TABLE `pma__history`
  ADD PRIMARY KEY (`id`),
  ADD KEY `username` (`username`,`db`,`table`,`timevalue`);

--
-- Indexes for table `pma__navigationhiding`
--
ALTER TABLE `pma__navigationhiding`
  ADD PRIMARY KEY (`username`,`item_name`,`item_type`,`db_name`,`table_name`);

--
-- Indexes for table `pma__pdf_pages`
--
ALTER TABLE `pma__pdf_pages`
  ADD PRIMARY KEY (`page_nr`),
  ADD KEY `db_name` (`db_name`);

--
-- Indexes for table `pma__recent`
--
ALTER TABLE `pma__recent`
  ADD PRIMARY KEY (`username`);

--
-- Indexes for table `pma__relation`
--
ALTER TABLE `pma__relation`
  ADD PRIMARY KEY (`master_db`,`master_table`,`master_field`),
  ADD KEY `foreign_field` (`foreign_db`,`foreign_table`);

--
-- Indexes for table `pma__savedsearches`
--
ALTER TABLE `pma__savedsearches`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `u_savedsearches_username_dbname` (`username`,`db_name`,`search_name`);

--
-- Indexes for table `pma__table_coords`
--
ALTER TABLE `pma__table_coords`
  ADD PRIMARY KEY (`db_name`,`table_name`,`pdf_page_number`);

--
-- Indexes for table `pma__table_info`
--
ALTER TABLE `pma__table_info`
  ADD PRIMARY KEY (`db_name`,`table_name`);

--
-- Indexes for table `pma__table_uiprefs`
--
ALTER TABLE `pma__table_uiprefs`
  ADD PRIMARY KEY (`username`,`db_name`,`table_name`);

--
-- Indexes for table `pma__tracking`
--
ALTER TABLE `pma__tracking`
  ADD PRIMARY KEY (`db_name`,`table_name`,`version`);

--
-- Indexes for table `pma__userconfig`
--
ALTER TABLE `pma__userconfig`
  ADD PRIMARY KEY (`username`);

--
-- Indexes for table `pma__usergroups`
--
ALTER TABLE `pma__usergroups`
  ADD PRIMARY KEY (`usergroup`,`tab`,`allowed`);

--
-- Indexes for table `pma__users`
--
ALTER TABLE `pma__users`
  ADD PRIMARY KEY (`username`,`usergroup`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `pma__bookmark`
--
ALTER TABLE `pma__bookmark`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pma__column_info`
--
ALTER TABLE `pma__column_info`
  MODIFY `id` int(5) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pma__export_templates`
--
ALTER TABLE `pma__export_templates`
  MODIFY `id` int(5) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pma__history`
--
ALTER TABLE `pma__history`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pma__pdf_pages`
--
ALTER TABLE `pma__pdf_pages`
  MODIFY `page_nr` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pma__savedsearches`
--
ALTER TABLE `pma__savedsearches`
  MODIFY `id` int(5) UNSIGNED NOT NULL AUTO_INCREMENT;
--
-- Database: `test`
--
CREATE DATABASE IF NOT EXISTS `test` DEFAULT CHARACTER SET latin1 COLLATE latin1_swedish_ci;
USE `test`;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
