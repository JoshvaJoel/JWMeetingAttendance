# Meeting Attendance Reporter

This application is a simple, efficient tool designed to help you easily track and report meeting attendance. It streamlines the process of counting attendees for different meeting formats (in-person, virtual, or hybrid) and generates a pre-formatted message ready to be shared on WhatsApp.

The application is built as a fully static website using Next.js, TypeScript, and Tailwind CSS, ensuring it is fast, reliable, and can be hosted anywhere.

## How It Works

The main interface is a single form with several fields that allow you to input your attendance data. Based on your selections, the application performs calculations and generates a summary message.

### Form Fields and Logic

Here is a breakdown of each field and the logic behind it:

#### 1. Congregation Name
- **Purpose:** To identify the congregation for which the report is being made.
- **Logic:** This is a required text field. The name you enter here will be the main title in the generated WhatsApp message.

#### 2. Meeting Date
- **Purpose:** To select the date of the meeting.
- **Logic:** Defaults to the current date. This date is used for two things:
    1. It's included in the generated report message.
    2. It automatically determines the `Meeting Type`.

#### 3. Meeting Type
- **Purpose:** Displays whether the meeting is a "Midweek" or "Weekend" meeting.
- **Logic:** This is a read-only field that is automatically calculated based on the selected `Meeting Date`. If the day is a Saturday or Sunday, it will show "Weekend". Otherwise, it will show "Midweek".

#### 4. Meeting Mode
- **Purpose:** To select the format of the meeting. This is the core setting that changes how you input attendance.
- **Options & Logic:**
    - **Kingdom Hall:** For in-person only meetings. You enter a single number for the total attendance.
    - **Zoom:** For virtual-only meetings. A table appears where you can list families or individuals and their respective device counts. The total is calculated automatically from the table.
    - **Hall + Zoom:** For hybrid meetings. It provides two separate input fields for "Kingdom Hall Attendance" and "Zoom Attendance". The application intelligently pre-fills these fields if you have already entered data in the "Kingdom Hall" or "Zoom" modes during the same session, saving you from entering the same numbers twice.

#### 5. View
- **Purpose:** To switch between visual themes for the user interface.
- **Options & Logic:**
    - **Light Mode:** The default theme.
    - **Dark Mode:** A darker theme for better viewing in low-light conditions.
    - Your preference is automatically saved in your browser, so it will be remembered the next time you visit.

#### 6. Attendance
- **Purpose:** The section where you input the attendance counts.
- **Logic:** The inputs displayed here change based on the selected `Meeting Mode`.
    - **Kingdom Hall Mode:** A single input field for the total hall attendance.
    - **Zoom Mode:** A dynamic table where you can add or remove rows. Each row has a "Name" and a "Count" field. The "Total Zoom" is automatically summed up from all the "Count" fields in the table.
    - **Hall + Zoom Mode:** Two separate input fields for hall and Zoom attendance, with a "Grand Total" calculated and displayed automatically.

### Generating the Report

- **Submit Button:** Once you've filled out the form, clicking the "Submit" button generates the attendance report.
- **Generated Message Card:** A new card appears below the form containing the formatted message. The message content changes based on the selected `Meeting Mode` to be clear and concise.
    - **Copy Message:** A button to quickly copy the entire message to your clipboard.
    - **Share to WhatsApp:** A button that opens WhatsApp with the message pre-filled, ready for you to send to a contact or group.

This tool is designed to be responsive and works seamlessly on both desktop and mobile devices.
