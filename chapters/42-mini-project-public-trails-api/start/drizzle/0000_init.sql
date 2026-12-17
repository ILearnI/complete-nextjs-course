CREATE TABLE `reviews` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`rating` integer NOT NULL,
	`text` text NOT NULL,
	`client` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `reviews_slug_idx` ON `reviews` (`slug`);--> statement-breakpoint
CREATE TABLE `webhook_events` (
	`delivery_id` text PRIMARY KEY NOT NULL,
	`type` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL
);
