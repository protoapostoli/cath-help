---
title: Funeral Files
description: Managing Catholic funeral liturgies, vigil services, mortuary coordination, and bereavement tracking.
---

The **Funeral Files** module (`/funeral-files`) helps parish staff, bereavement ministers, and priests organize Order of Christian Funerals liturgies with compassion and efficiency.

---

## Creating a Funeral File

1. Go to **Funeral Files** and click **+ New Funeral File** (`/funeral-files/create`).
2. Enter the initial details:
   - **Deceased Information**: Full name, date of birth, date of death, parishioner status.
   - **Primary Family Contact (Next of Kin)**: Name, relationship to deceased, phone, and email.
   - **Funeral Home**: Funeral home name, contact person, and phone. The app suggests funeral homes your parish has used before (see [Funeral homes and their coordinators](#funeral-homes-and-their-coordinators)).
   - **Cemetery / Burial Site**: Location of the Graveside Committal service.
3. Click **Create Funeral File**.

---

## Funeral homes and their coordinators

Catholic Office remembers the funeral homes your parish works with and the coordinators at each one, so you don't have to look up the same phone numbers every time.

- **Pick a funeral home**: Start typing in **Funeral home** and a list of homes your parish has used before appears. Click one, or use the arrow keys and press Enter.
- **Pick the coordinator**: If that home has one coordinator, their name and phone are filled in for you. If it has more than one, the **Contact person** box shows them all with their phone numbers, so you can choose who is handling this funeral.
- **Nothing is overwritten**: If you already typed a contact person or phone, picking a funeral home leaves them as they are.
- **Add a new coordinator**: Type their name and phone. A note under the boxes says they will be added to that funeral home's list when you save. To add them right away, click **Add to this funeral home now**.
- **Take someone off the list**: In the **Contact person** list, click **Remove from list** next to a coordinator who has left. Funeral files you already saved keep the name and phone they had. If you type that person again on a future funeral, they come back to the list.
- **Take a funeral home off the list**: In the **Funeral home** suggestions, click **Remove from list** next to a home your parish no longer uses. This takes its coordinators off the list too. Saved funeral files keep the name they had.

The list is shared by everyone at your parish who works on funeral files, and other parishes never see it. You can use the same boxes when you edit the funeral home on an existing file.

:::tip
The list keeps names the way they were typed. If you see the same funeral home spelled two ways, click **Remove from list** next to the spelling you don't want.
:::

---

## Coordinating the Funeral Services

Within the funeral file (`/funeral-files/{id}`), you can coordinate all three stations of the Catholic funeral rite:

### 1. Multi-Stage Liturgy Scheduling
- **Viewing, Rosary, or Vigil Service**: Add one or more gatherings before the funeral. For each, choose the kind (**Viewing**, **Rosary**, **Vigil Service**, or **Other**) and enter the date, time, location, and who will lead it. A viewing is often held for an hour or two right before the funeral.
- **Funeral Mass / Liturgy**: Date, time, church location, and presiding celebrant/concelebrants/deacons.
- **Rite of Committal**: Date, time, cemetery location, and presider.
- **Reception**: Hall booking coordination for the post-funeral parish reception.

### Putting the services on the parish calendar

Open the file's **Calendar** tab to see which services are already on the parish calendar.

- **Schedule buttons**: Each viewing, rosary, vigil, or committal that has a date and time but isn't on the calendar yet gets its own button, such as **Schedule Viewing** or **Schedule Rosary**. The scheduler opens with the date, time, and a title like "Viewing: Andy Anderson" already filled in.
- **This event is the**: Each linked event shows what part of the funeral it is: **Funeral Mass / Liturgy**, **Viewing / Visitation**, **Vigil / Rosary**, **Committal / Graveside**, or **Funeral Reception**. Change it if it's wrong.
- **Rename on calendar**: Click this on a linked event to change its title on the parish calendar. The box suggests a title that matches the kind of event, such as "Rosary: Andy Anderson" instead of "Funeral: Andy Anderson". When you change **This event is the**, the app offers the matching title, and you can click **Use this title** or keep the current one. You only see this button if you're allowed to change that event.

### 2. Liturgy Planning & Family Selections
- **Scripture Readings**: First Reading (Old Testament), Responsorial Psalm, Second Reading (New Testament), Gospel.
- **Music & Hymns**: Entrance hymn, Offertory, Communion, Song of Farewell, and Recessional.
- **Liturgical Ministers**: Family readers, gift bearers, pallbearers, and altar servers.
- **Words of Remembrance**: Speaker name and parish guidelines compliance.

### 3. Requirements Checklist
- Track the diocesan funeral fee schedule, cremation permission documents (if applicable), and memorial bulletin/program drafts.

### 4. Financial Ledger
- Manage church fees, organist/cantor fees, and altar server stipends.
- Log payments made directly by the family or invoiced to the funeral home/mortuary.

---

## Customizing Funeral Requirements

Configure default checklist items at:
- **Settings** > **Funeral Requirements** (`/settings/funeral-requirements`).
