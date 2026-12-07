---
title: Updates
description: Updates to the site.
---

:::tip
Most recent updates will be at the top, and then continue in descending order.
:::

## December 2026

- **Liturgy Planner**: Plan each Mass, wedding, funeral, or other liturgy in one place. Add readings (with a lectionary lookup), music, ministers, notes, and comments for your team. Use checklists and reusable plan templates, and open a printable **run sheet** for any plan. See the [Liturgy Planner guide](/guides/liturgy_planner/overview/).
- **Liturgy Files Library**: Upload music, readings, and other liturgy documents, then share them with a link that expires after 7, 14, 30, or 90 days. Files nobody has used for 18 months go to a deletion queue first, with a 30-day grace period. See [Shared Files](/guides/shared_files/overview/).
- **RSVP Event Wizard**: A five-step wizard to create an RSVP event, add guests, and send invitations. See [Event Wizard](/guides/rsvp_invites/event_wizard/).
- **Sign-ups editor overhaul**: Cleaner tabs for details, questions, spots or shifts, and sharing. Add a QR code and flyer for each form.
- **Spanish translations**: Much of the app now appears in Spanish, including the Liturgy Planner.
- **Presider schedule**: Clergy short names now appear on published presider schedules.

## November 2026

- **VIRTUS Safe Environment tracking**: Track training, background checks, Code of Conduct, and renewals for staff and volunteers. Sync volunteers, find duplicates, and send reminders before items expire. See the [VIRTUS guide](/guides/virtus/overview/).
- **Mass volunteer scheduling**: Auto-Assign fills open slots using your rules and fair rotation. Each role has its own **Draft** and **Published** schedule, and volunteers only see roles that are published. See [Mass Volunteer Schedule](/guides/volunteers/mass_schedule/).
- **Parish closures and holiday schedule**: Record federal holidays, solemnities, and parish closures so they block rooms and show on the calendar. See [Parish Closures](/guides/parish_closures/closures_and_holidays/).
- **Sign-up waitlists and limits**: Limit how many spots, items, or claims a person can take. Waitlisted people are promoted when a spot opens. Cancelling a sign-up event notifies everyone affected, and staff get an alert for anyone who could not be notified. See [Sign-ups](/guides/signups/overview/).
- **Approval email digests**: Get a summary email of pending event requests and changes, instead of one email per request.
- **Natural-language event requests**: Type a request in a sentence, such as "Mass Saturday 5pm in the church," and the form fills in the date, time, room, and ministry for you to check.
- **Long-term event requests**: Choose Short-Term or Long-Term when requesting an event, so recurring events follow a clearer approval path.

## August 2026

- **Sacramental & Event Tracking Files**: Released dedicated tracking modules for **Marriage Files**, **Baptism Files** (including public online parent registration forms), **Quinceañera Files**, **Funeral Files**, and **Facility Rental Files**, complete with customizable requirement checklists and digital document uploads.
- **Accounts Receivable & Debt Ledger**: Centralized tracking of parish fees, deposits, payments, and printable financial statements across all sacramental and rental files.
- **Pastoral Care & Homebound Ministry**: Full-featured sick call emergency triage with priest/EMHC visit assignments, printable sick call cards, care facility directories, homebound visit logs, and real-time Slack channel integration.
- **Liturgical Presider Scheduling & Mass Intentions**: Automated priest and deacon assignment scheduler with USCCB liturgical calendar sync, iCal calendar feeds, public presider web links, and Mass Intention stipend tracking.
- **Parish Tasks & Kanban Boards**: Collaborative task management with Board (Kanban), Table, Calendar, and Timeline views, custom workflow columns, labels, and card checklists.
- **Unified Mentions & Activity Logs**: Real-time `@mentions` notification dashboard with direct record bridges and team-wide global activity audit logs.
- **Event Request Wizard & Public Embeds**: Modern step-by-step event submission wizard and embeddable iframe calendars for parish websites.

## 29 April 2026

 - **New Mention & Tagging System**: Users can now mention or tag other users inside Reception and related areas. Tagged users receive in-app notifications, making collaboration faster and helping staff stay informed.
 - **Reception Dashboard Improvements**: The Reception area received several interface upgrades, including a more modernized dashboard and improved quick links for faster navigation.
 - **Reception Queue Enhancements**: The Reception index now displays up to 5 upcoming/pending events for quicker review and better visibility.
 - **Recurring Event Requests (Long-Term Requests)**: Users can now submit recurring event requests for ongoing or repeating events, making it easier to request weekly, monthly, or seasonal events.
 - **Request Type Selection Added**: When submitting requests, users can now choose between:
   - **Short-Term Request**
   - **Long-Term Request**
   - This makes the approval workflow clearer and more organized.
 - **Event Listing Improvements**: The event list has been upgraded with new tools, including:
   - Updated display of event name, ministry, and requester
   - Filtering by user
   - Easier browsing and management of events

## 20 October 2025

 - **New Presider Scheduler**: Pastors are now able to stream-line the scheduling of priests for all their liturgies.

## 5 June 2025

 - Released today. Two new features: Invites & RSVPs and Key Log.
   - Invites & RSVPs send out invitations and help keep track of guests.
   - The Key Log will allow easier tracking of keys in the front office.

## 27 December 2023

 - Fixed an issue with new event requests, added Day Light Savings (DST) support for exceptions.

## 15 December 2023

 - Added the new **Reception Sick Call and Event Log** features to the site.
 - This will keep priests and necessary staff up-to-date on events and incoming sick call requests.

## 13 December 2023

 - Ported the help docs to Starlight built on Astro.build.
 - Now hosting help docs on Cloudflare Pages instead of having it run on Google App Engine.
   - In the longrun this should save on instance costs.
 - Help docs are now accessible at [help.catholicoffice.com](https://help.catholicoffice.com).
 - Will soon be hosting the main page on Cloudflare Pages as well accessible from the primary web address [catholicoffice.com](https://catholicoffice.com).
 - The app itself will be accessible from [app.catholicoffice.com](https://app.catholicoffice.com)

## 15 November 2023

 - **Major update released over the weekend**. I focused on the underlying recurrence rule, and how the system understands it. Before it would parse the rule, and programatically create all the events, which took several seconds. Now, I have the system actually create the events and put them in the database. This reduced load times into the milliseconds zone, which is a great improvement.
 - Released the **new Month and Week views** for the calendar. These have been hand crafted to allow for complete control over the look and feel of the calendar, and consequently, how things run in the background. Before, it was like throwing data into a black box and hoping it did what I expected.
 - **Added "Deleted Events"** to the Calendar menu dropdown. This effectively acts as a trashcan. This needed to be added because I started using soft deletes.
 - Also made some **small adjustments to running reports** which was requested by users. Moved the day of the week into its own column so that proper sorting can be done.
 - **Added HoneyBadger.io error reporting** to the system, so the user never sees what the errors are, they just know there was an error. The errors are logged and emailed to me so I can work on them. Most users wouldn't report the error as requested, so I figured I'd just programatically do it for them. 😊
 - Noticed errors were being thrown when a calendar app would hit our webdav url, because it would take 22+ seconds to load the data and send it. Now we're pre-fetching all the data the calendar will use which reduces load times substantially, and then putting that data into cache for 2 hours, which reduces load times even more upon subsequent hits. We should be seeing sub 10 seconds load times for webdav the first time, and then sub 1 second load times for webdav on subsequent requests.
 - Only one downside to caching calendar data is that it will be upto 2 hours out of date. I figure this is acceptable when 99% of events are not input the day they occur.
 - **Updated the way Start and End time** are handled when the user requests a new event. Changed this to "defer" hoping that it'll prevent the *"Start time cannot be after End Time"* error that occasionally pops up.

## 1 August 2023

 - Small updates today. Fixed a small bug that prevented some users from being able to update events even though they had the correct permissions.
 - Hopefully fixed a bug with time inputs on the event request page. Users were complaining that they'd get notifications incorrectly telling them that the start time was after their end time. Hopefully fixed this bug.


## 27 June 2023

 - The most obvsious update is the **help documentation** that you're currently reading! I'll do my best to keep this all up to date.
 - Small update to the **quick links** on the dashboard, making them more user friendly and readable, plus added a quick link to the help docs.
 - You can now **double click on the Calendar** in order to open the **Event Request Page** and have it auto-populate the date and times.
 - I've added some validation to the **Event Request Page** that checks to make sure that your start time is **before** your end time. This prevents issues with room booking and displaying events in the Calendar.
 - **Exceptions Bug** - There was a bug with the exceptions options in the recurring event button. It's been squashed.
 - You should have noticed some **small tweaks to the UI**, like the favicon has been updated to be dark-mode friendly. And we finally have a new icon/logo in the top left of the website!