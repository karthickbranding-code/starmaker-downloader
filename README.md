# StarMaker Downloader

A responsive web interface for resolving supported **public** StarMaker share links, checking a candidate media URL, and previewing accessible media.

Repository: https://github.com/karthickbranding-code/starmaker-downloader

## Current first-build scope
- Responsive paste-link interface.
- Backend validates submitted hostnames against an allowlists.
- Direct recording IDs are read from supported query/path patterns.
- StarMaker Onelink redirects are followed manually with a redirect limit and host validation.
- The resolver does not mistake `from_sid` for a recording ID.
- Candidate media URL is checked before it is returned.
- Browser audio/video preview controls are included.

## Important: endpoint assumptions are unverified
The candidate media URL follows the pattern discussed during planning:
```
https://static.smintro.com/production/uploading/recordings/{SID}/master.mp4
```
This is **not guaranteed to be a current or universal StarMaker endpoint**. The resolver checks it at runtime and reports an error if unavailable. The SID parser recognizes `recordingId`, `recording_id`, `sid`, and numeric recording/share path segments. It deliberately ignores `from_sid`, which may identify an account rather than a recording. Additional formats must be confirmed with public sample links before adding parsers.

## Requirements
- PHP 8.1+
- PHP cURL extension enabled
- HTTPS hosting recommended

## Local setup
1. Clone or download this repository.
2. Place the project in a PHP-enabled web root.
3. Ensure PHP cURL is enabled.
4. Run `php -S localhost:8000` from the project directory.
5. Visit http://localhost:8000.

## Deployment
Upload the repository contents to a PHP-enabled hosting account and point the domain document root to the project directory. GitHub Pages can host the static interface, but **cannot execute the PHP resolver**. Use PHP hosting for the complete application.

## Audio and MP3 status
The current build previews the verified source media URL using browser audio/video elements. It does **not** yet create an MP3 file. MP3 conversion requires a permitted source file and a server-side media converter such as FFmpeg, plus hosting support and resource limits. The conversion feature must be implemented and tested separately; the interface does not claim an MP3 download is available yet.

## Safety and responsible use
- Only use recordings you own or have permission to download.
- Private recordings, login walls, and access controls are not bypassed.
- The resolver uses a hostname allowlist and does not accept arbitrary media URLs.
- Do not deploy as an unrestricted proxy or expose server credentials.
- Follow StarMaker's terms and applicable copyright law.

## Next verification tasks
1. Test one known public direct recording link.
2. Test one known public Onelink share.
3. Confirm resolved URL and content type using current responses.
4. Update only verified SID extraction rules and media endpoint.
5. Add MP3 conversion only after confirming hosting and FFmpeg availability.
