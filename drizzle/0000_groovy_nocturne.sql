CREATE TABLE `doubt_replies` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`doubt_id` integer,
	`reply_text` text NOT NULL,
	`is_admin` integer DEFAULT false,
	`replier_name` text NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`doubt_id`) REFERENCES `doubts`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `doubts` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`is_public` integer DEFAULT true,
	`is_resolved` integer DEFAULT false,
	`student_name` text NOT NULL,
	`student_email` text NOT NULL,
	`attachment_url` text,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `exam_settings` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`setting_key` text NOT NULL,
	`setting_value` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `exam_settings_setting_key_unique` ON `exam_settings` (`setting_key`);--> statement-breakpoint
CREATE TABLE `fake_stats` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`stat_name` text NOT NULL,
	`stat_value` integer NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `pdfs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`subject` text NOT NULL,
	`chapter` text NOT NULL,
	`title` text NOT NULL,
	`type` text NOT NULL,
	`difficulty` text NOT NULL,
	`duration` integer,
	`file_url` text NOT NULL,
	`thumbnail_url` text,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `visitor_logs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`session_id` text NOT NULL,
	`visited_at` text NOT NULL
);
