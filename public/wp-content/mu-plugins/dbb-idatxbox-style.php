<?php
/**
 * Plugin Name: DBB ID@Xbox page style
 * Description: Makes the ID@Xbox page (ID 205, slug idatxbox) look like the rest of the site. On that ONE page it loads a stylesheet and script deployed from the Backlog_Website_Home GitHub repo (public/wp-css/) and shows the home site's header at the top. It does not read, write or change any page content, plugin, script or setting in the database.
 * Version: 1.2.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/*
 * ROLLBACK SWITCH.
 * To turn everything this file does off, change true to false below, commit, push.
 * The file stays in place (never delete it: see README, "WordPress bridge").
 */
if ( ! defined( 'DBB_IDATXBOX_STYLE_ENABLED' ) ) {
	define( 'DBB_IDATXBOX_STYLE_ENABLED', true );
}

/*
 * The one page this is for. Verified on the live site (WordPress REST API):
 * page ID 205, slug "idatxbox", published, no parent, https://deathbybacklog.com/idatxbox/
 * If that page is ever deleted and recreated, update both values here.
 */
const DBB_IDATXBOX_PAGE_ID   = 205;
const DBB_IDATXBOX_PAGE_SLUG = 'idatxbox';

/** True only on the front end of the ID@Xbox page, with the switch on. */
function dbb_idatxbox_is_target_page() {
	if ( ! DBB_IDATXBOX_STYLE_ENABLED || ! is_page( DBB_IDATXBOX_PAGE_ID ) ) {
		return false;
	}
	$page = get_queried_object();
	return $page instanceof WP_Post && DBB_IDATXBOX_PAGE_SLUG === $page->post_name;
}

/** The folder the GitHub deploy writes to (the site root, two levels above this plugin). */
function dbb_idatxbox_site_root() {
	return dirname( __DIR__, 2 );
}

/**
 * The home site's header, copied from the deployed home page (index.html in the
 * site root) so the menu is always the same as the home site's. Returns '' if
 * anything looks wrong, in which case WordPress's own header stays.
 */
function dbb_idatxbox_header_html() {
	static $html = null;
	if ( null !== $html ) {
		return $html;
	}
	$html = '';

	$file = dbb_idatxbox_site_root() . '/index.html';
	if ( ! is_readable( $file ) || filesize( $file ) > 2000000 ) {
		return $html;
	}
	$page = (string) file_get_contents( $file );
	if ( ! preg_match( '#<header class="site-header">.*?</header>#s', $page, $m ) ) {
		return $html;
	}
	$header = $m[0];

	// Sanity: it must be the real header (has the menu, no scripts or iframes inside).
	if ( false === strpos( $header, 'class="site-nav"' ) || preg_match( '#<(script|iframe|form)#i', $header ) ) {
		return $html;
	}

	// On the home page "Home" is the current page; here "ID@Xbox" is.
	$header = str_replace( ' aria-current="page"', '', $header );
	$header = preg_replace( '#<a href="([^"]*/idatxbox/?)">#', '<a href="$1" aria-current="page">', $header );

	$html = $header;
	return $html;
}

// 1. Stylesheet + header script (only if the files exist; otherwise WordPress renders as before).
add_action(
	'wp_enqueue_scripts',
	function () {
		if ( ! dbb_idatxbox_is_target_page() ) {
			return;
		}

		$css = dbb_idatxbox_site_root() . '/wp-css/idatxbox.css';
		if ( is_readable( $css ) ) {
			// Version = file modification time, so a new deploy busts browser caches.
			wp_enqueue_style( 'dbb-idatxbox', home_url( '/wp-css/idatxbox.css' ), array(), (string) filemtime( $css ) );
		}

		$js = dbb_idatxbox_site_root() . '/wp-css/dbb-header.js';
		if ( is_readable( $js ) && '' !== dbb_idatxbox_header_html() ) {
			wp_enqueue_script( 'dbb-idatxbox-header', home_url( '/wp-css/dbb-header.js' ), array(), (string) filemtime( $js ), true );
		}
	},
	100 // after the theme and the ID@Xbox importer plugin stylesheets
);

// 2. Early in <head>: pick light/dark the same way the home site does (saved choice, else system setting).
add_action(
	'wp_head',
	function () {
		if ( ! dbb_idatxbox_is_target_page() ) {
			return;
		}
		?>
<script>(function(){try{var s=localStorage.getItem("dbb-theme");var t=(s==="light"||s==="dark")?s:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();</script>
		<?php
	},
	1
);

// 3. Top of <body>: the home site's header.
add_action(
	'wp_body_open',
	function () {
		if ( ! dbb_idatxbox_is_target_page() ) {
			return;
		}
		echo dbb_idatxbox_header_html(); // phpcs:ignore WordPress.Security.EscapeOutput -- our own deployed file, validated above.
	}
);
