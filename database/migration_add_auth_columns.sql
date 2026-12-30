-- Migration: إضافة أعمدة التوكن واسترجاع كلمة السر على قاعدة بيانات موجودة أصلاً (زي قاعدة الإنتاج على InfinityFree)
-- شغّل هاد الملف مرة وحدة من phpMyAdmin (تبويب SQL) على قاعدة البيانات الحالية.
-- ما بيمسح ولا يغيّر أي بيانات موجودة، بس بيضيف أعمدة جديدة.

ALTER TABLE `doctors`
  ADD COLUMN `auth_token` varchar(64) DEFAULT NULL,
  ADD COLUMN `auth_token_expires` datetime DEFAULT NULL,
  ADD COLUMN `reset_token` varchar(64) DEFAULT NULL,
  ADD COLUMN `reset_token_expires` datetime DEFAULT NULL,
  ADD KEY `auth_token` (`auth_token`),
  ADD KEY `reset_token` (`reset_token`);

ALTER TABLE `patients`
  ADD COLUMN `auth_token` varchar(64) DEFAULT NULL,
  ADD COLUMN `auth_token_expires` datetime DEFAULT NULL,
  ADD COLUMN `reset_token` varchar(64) DEFAULT NULL,
  ADD COLUMN `reset_token_expires` datetime DEFAULT NULL,
  ADD KEY `auth_token` (`auth_token`),
  ADD KEY `reset_token` (`reset_token`);
