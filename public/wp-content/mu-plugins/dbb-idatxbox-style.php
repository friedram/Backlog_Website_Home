<?php
/**
 * Plugin Name: DBB ID@Xbox page style
 * Description: Loads the ID@Xbox page stylesheet (deployed from the Backlog_Website_Home GitHub repo, public/wp-css/idatxbox.css) on ONE page only: the ID@Xbox page (ID 205, slug idatxbox). It adds a single <link> tag. It does not read, write or change any page content, plugin, script or setting.
 * Version: 1.1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/*
 * ROLLBACK SWITCH.
 * To turn the styling off everywhere, change true to false below, commit, push.
 * The file stays in place (never delete it: see README, "WordPress bridge").
 */
if ( ! defined( 'DBB_IDATXBOX_STYLE_ENABLED' ) ) {
	define( 'DBB_IDATXBOX_STYLE_ENABLED', true );
}

/*
 * The one page this style is for. Verified on the live site (WordPress REST API):
 * page ID 205, slug "idatxbox", published, no parent, https://deathbybacklog.com/idatxbox/
 * If that page is ever deleted and recreated, update both values here.
 */
const DBB_IDATXBOX_PAGE_ID   = 205;
const DBB_IDATXBOX_PAGE_SLUG = 'idatxbox';

add_action(
	'wp_enqueue_scripts',
	function () {
		if ( ! DBB_IDATXBOX_STYLE_ENABLED ) {
			return;
		}

		// Only the ID@Xbox page: must be a single published page with BOTH the right ID and the right slug.
		if ( ! is_page( DBB_IDATXBOX_PAGE_ID ) ) {
			return;
		}
		$page = get_queried_object();
		if ( ! ( $page instanceof WP_Post ) || DBB_IDATXBOX_PAGE_SLUG !== $page->post_name ) {
			return;
		}

		// The CSS file is deployed to the site root (public_html/wp-css/), two folders above this
		// plugin (public_html/wp-content/mu-plugins/). Fail soft: if it is missing, WordPress renders as before.
		$file = dirname( __DIR__, 2 ) . '/wp-css/idatxbox.css';
		if ( ! is_readable( $file ) ) {
			return;
		}

		// Version = file modification time, so a new deploy busts browser caches.
		wp_enqueue_style(
			'dbb-idatxbox',
			home_url( '/wp-css/idatxbox.css' ),
			array(),
			(string) filemtime( $file )
		);
	},
	100 // after the theme and the ID@Xbox importer plugin stylesheets
);
