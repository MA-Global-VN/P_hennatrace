CREATE TABLE `favorites` (
	`design_id` text PRIMARY KEY NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `results` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`kind` text NOT NULL,
	`file_path` text NOT NULL,
	`thumb_path` text,
	`duration_ms` integer,
	`design_ref` text,
	`person` text DEFAULT '' NOT NULL,
	`occasion` text,
	`drawn_on` text,
	`date` text NOT NULL,
	`note` text DEFAULT '' NOT NULL,
	`saved_to_photos` integer DEFAULT false NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `results_date_idx` ON `results` (`date`,`created_at`);--> statement-breakpoint
CREATE INDEX `results_design_idx` ON `results` (`design_ref`);--> statement-breakpoint
CREATE TABLE `settings` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `trace_state` (
	`design_ref` text NOT NULL,
	`mode` text NOT NULL,
	`x` real NOT NULL,
	`y` real NOT NULL,
	`scale` real DEFAULT 1 NOT NULL,
	`rotation` real DEFAULT 0 NOT NULL,
	`flip_h` integer DEFAULT false NOT NULL,
	`opacity` integer NOT NULL,
	`line_color` text NOT NULL,
	`step_index` integer DEFAULT 0 NOT NULL,
	`show_all` integer DEFAULT false NOT NULL,
	`show_grid` integer DEFAULT false NOT NULL,
	`stroke_width` text DEFAULT 'normal' NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	PRIMARY KEY(`design_ref`, `mode`)
);
--> statement-breakpoint
CREATE TABLE `user_designs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`file_path` text NOT NULL,
	`width` integer NOT NULL,
	`height` integer NOT NULL,
	`mode` text DEFAULT 'lines' NOT NULL,
	`detail` integer DEFAULT 5 NOT NULL,
	`inverted` integer DEFAULT false NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
);
