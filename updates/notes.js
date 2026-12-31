/* ══════ UPDATE NOTICES — MMH CRM (same approach as Report Hub) ══════
   Thông báo cập nhật của CRM viết HOÀN TOÀN bằng tiếng Anh (người dùng yêu cầu 08/10/2026 — nhóm Thái cùng đọc).
   Mỗi lần sửa / thêm tính năng: thêm 1 mục MỚI LÊN ĐẦU mảng. id duy nhất, không đổi sau khi phát hành.
   · date: YYYY-MM-DD — tự hiện khi đăng nhập trong 7 ngày · type: "new" | "imp" | "fix" · img: updates/<version>/…jpg
   · en: nội dung cho EMAIL cập nhật (UPM) — giữ cùng số mục với items (ảnh lấy theo thứ tự) */
(function(){
function E(u){ u.en={ title:u.title, items:u.items.map(function(i){ return { title:i.title, text:i.text }; }) }; return u; }
window.MMH_UPDATES = [
  E({
    id:"2026-12-31-v43.1", version:"v43.1", date:"2026-12-31",
    title:"Weekly report: any task counts, and unsaved tasks are easy to fix",
    summary:"Each working day needs just one task of any kind. One task with a problem no longer holds back the others.",
    items:[
      { type:"imp", icon:"✓", title:"Any task counts for a working day", text:"A visit is not required. Other tasks such as writing the weekly report, calls, messages, presentations and business trips all count. The extra question about next week's visit plan is gone.", img:"updates/v43.1/gui-bao-cao.jpg" },
      { type:"fix", icon:"✓", title:"One problem no longer stops the rest", text:"Before, one rejected item in <b>Other tasks</b> held back everything entered after it, while the screen looked saved. Now only that item waits. Tap the red bar to see the reason, then choose <b>Thử lại</b> (Try again) or <b>Bỏ</b> (Discard).", img:"updates/v43.1/chua-luu.jpg" },
      { type:"fix", icon:"✓", title:"First task of a new month", text:"A task typed right after the month's key task is created is now saved in that key task." },
      { type:"imp", icon:"✓", title:"Older tasks listed on their own", text:"In the weekly report check, unfinished tasks from previous weeks are listed apart from this week's tasks, with the full date." }
    ]
  }),
  E({
    id:"2026-12-30-v43.0", version:"v43.0", date:"2026-12-30",
    title:"Tender follow-up inside the CRM",
    summary:"Dental and Surgical Vietnam: open Tender Map from the CRM and update each hospital in one shared list.",
    items:[
      { type:"new", icon:"✓", title:"Tender Map opens in the CRM", text:"Click <b>Follow up thầu</b> in the menu, or <b>Tender Map</b> on the Priorities page of Sales home. The <b>CRM</b> button at the top left brings you back." },
      { type:"new", icon:"✓", title:"Update expected sales", text:"Enter the quantity per year, the month the next contract starts and the plan. The expected sales value is calculated for you, and the last visits from the CRM are shown next to the form." },
      { type:"new", icon:"✓", title:"One list for everyone", text:"The CRM, Tender Map and the Google Sheet <b>Follow up thầu MMH</b> use the same data. An update made in one place shows in the others." },
      { type:"imp", icon:"✓", title:"MANI fit for each tender", text:"Each tender shows matching MANI codes and compares the planned price with the average awarded price of MANI." }
    ]
  }),
  E({
    id:"2026-12-30-v42.8", version:"v42.8", date:"2026-12-30",
    title:"Everyone edits only their own work, and chat counts as customer care",
    summary:"All teams: a teammate's work opens in view mode. New account cases can log a Messenger, Zalo, LINE, phone or e-mail contact on the spot.",
    items:[
      { type:"imp", icon:"✓", title:"Your own work only", text:"Field visits, other tasks, presentations, monthly plans, ADP, orders, customer training and new account cases can be edited or deleted only by their PIC. Team leaders and managers can still view everything, assign work, send reminders and approve.", img:"updates/v42.8/chi-xem.jpg" },
      { type:"new", icon:"✓", title:"Care history in a new account case", text:"No contact in the weekly report yet? Click <b>Thêm lịch sử chăm sóc</b> (Add care history), pick the channel and write what was discussed. It is saved to the weekly report and the case is ready to send.", img:"updates/v42.8/cham-soc.jpg" },
      { type:"imp", icon:"✓", title:"Approvers see how the customer was contacted", text:"The approval e-mail lists visits, messages and calls, with the date and content of the last one. A screenshot of the chat can be attached as its own type of evidence." }
    ]
  }),
  E({
    id:"2026-12-29-v42.7", version:"v42.7", date:"2026-12-29",
    title:"Meeting note in tabs, one email thread per team and month",
    summary:"Vietnam teams, from January 2027: write the note by work area, then send it to everyone who attended.",
    items:[
      { type:"imp", icon:"✓", title:"Note in tabs", text:"The note has one wide writing area with tabs. Team meetings use work areas such as <b>Doanh số, nhà phân phối</b> and <b>Khách hàng, địa bàn</b>. The company meeting uses departments. Text is kept on your device while you write." },
      { type:"imp", icon:"✓", title:"Tasks to do", text:"Next to each tab, type the task and pick the people in charge." },
      { type:"new", icon:"✓", title:"Gửi meeting note", text:"After saving, click <b>Gửi meeting note</b>. All attendees receive it, with the head of department and the Director in CC. The second meeting of the month replies to the first email, so the team keeps one thread per month." }
    ]
  }),
  E({
    id:"2026-12-29-v42.6", version:"v42.6", date:"2026-12-29",
    title:"New MMG packaging on Sales home",
    summary:"Dental Vietnam: composite, bonding and whitening now show the new MMG packaging.",
    items:[
      { type:"imp", icon:"✓", title:"New product pictures", text:"On Sales home, orders, customers and priority lists show the new packaging. Each picture stands for a product group, so the names are now <b>Composite</b>, <b>Composite lỏng</b>, <b>Keo dán nha khoa</b> and <b>Tẩy trắng răng</b>." }
    ]
  }),
  E({
    id:"2026-12-29-v42.5", version:"v42.5", date:"2026-12-29",
    title:"Meeting note: tick several people for one follow-up task",
    summary:"Vietnam teams: type the task once and tick everyone in charge. Each person gets their own task.",
    items:[
      { type:"imp", icon:"✓", title:"Type the task, tick the people", text:"In the meeting note, click <b>+ Thêm việc</b>, type the task name and tick one or more people, then save. Each person fills in their own due date, progress and result." },
      { type:"new", icon:"✓", title:"Split a follow-up task", text:"Open the task, click <b>+ Thêm đầu việc</b> and tick each part when it is done." }
    ]
  }),
  E({
    id:"2026-12-29-v42.4", version:"v42.4", date:"2026-12-29",
    title:"Sales home: quick report, full Add menu, winning brands",
    summary:"Send the weekly report from the calendar, add contacts and customer training from the + button, and see which brand is winning each product.",
    items:[
      { type:"new", icon:"✓", title:"Weekly report button on the calendar", text:"Tap <b>Báo cáo</b> next to <b>Ngày / Tuần</b>. The report opens on the week you are viewing." },
      { type:"new", icon:"✓", title:"Contacts and customer training in the + button", text:"The <b>+</b> button now has three groups: field visits, customers and other work. <b>Người liên hệ</b> and, for Dental, <b>Đào tạo khách</b> are new there. All of them open the forms you already use." },
      { type:"imp", icon:"✓", title:"Stay on the customer after saving", text:"After you save a new customer or a contact, the customer opens right away with the new information. Tap a contact to edit it." },
      { type:"new", icon:"✓", title:"Winning brands on every card", text:"Next to each product you see the logo or short name of the brand that won. <b>Đã hết</b> means the contract has ended and no newer result is available." },
      { type:"new", icon:"✓", title:"Share of each brand", text:"Tap the brands to open the hospital's tender details with the share of each brand by quantity." },
      { type:"fix", icon:"✓", title:"MMH CRM and MMH Report are two separate apps again", text:"Chrome treated the two installed apps as one, so the MMH CRM icon could open Report Hub. If yours still does: open that window, choose <b>⋮</b> then <b>Uninstall</b> (leave the box that clears browsing data unticked), open the CRM link in Chrome and click <b>Cài app</b>." },
      { type:"fix", icon:"✓", title:"Installed app: normal text and photo sizes", text:"In the installed app, bold text could break onto its own line and some photos were shrunk. The installed app now looks the same as the browser." }
    ]
  }),
  E({
    id:"2026-12-29-v42.3", version:"v42.3", date:"2026-12-29",
    title:"Regular meetings are ready to use, and anyone can assign a task to anyone",
    summary:"Vietnam teams: Meeting 1, Meeting 2 and the MMH Monthly Meeting are created for you every month. One note-taker writes the meeting note and every member sees it. <b>Do not create a key task or sub-task for these meetings.</b> All teams, including Thailand: use the Follow list to assign and follow tasks.",
    items:[
      { type:"new", icon:"✓", title:"Meetings are already in your list", text:"Other tasks, the calendar and <b>Trang Sales</b> already contain your team's Meeting 1 (mid-month), Meeting 2 (end of month) and the MMH Monthly Meeting (start of month). The meeting is counted in the weekly report of everyone who attended." },
      { type:"new", icon:"✓", title:"Note-taker: one note for the whole team", text:"On the meeting day, open the meeting, write the note (all members are already selected), then choose the person in charge and type the name of each follow-up task, and save. Click the e-mail button to notify everyone with a task." },
      { type:"imp", icon:"✓", title:"Team meeting (Dental, Surgical)", text:"The automatic summary of forecast, tenders, field visits and presentations stays as reference. Notes are now written in one meeting note instead of a box in every part." },
      { type:"new", icon:"✓", title:"Follow list", text:"Click <b>Follow list</b> on the top bar (phone: More) to see tasks assigned to you and follow-ups from meetings. Update the due date, progress and result there. Use <b>New task</b> to assign a task to any colleague; if a date is not possible, click <b>Propose new due date</b>. Tasks that are due or overdue are reminded every morning." }
    ]
  }),
  E({
    id:"2026-12-28-v42.2", version:"v42.2", date:"2026-12-28",
    title:"Vietnam Sales: tasks from Back Office now appear in the CRM",
    summary:"Tasks that Back Office assigns to you are in <b>Công việc khác</b>, on the calendar and on <b>Trang Sales</b>. Update them here; there is no need to open Report Hub.",
    items:[
      { type:"new", icon:"✓", title:"See and update Back Office tasks", text:"Open <b>Công việc khác</b> or the calendar. Tasks marked <b>Back Office</b> were assigned by that department. Enter the result, progress and status: Back Office sees the update in its own file. These tasks are also included in your weekly report." },
      { type:"new", icon:"✓", title:"Ask for a later deadline", text:"Choose a later date and the app opens <b>Xin gia hạn</b>. Add the reason and send. The deadline changes after the request is approved. Bringing a deadline forward takes effect at once." }
    ]
  }),
  E({
    id:"2026-12-28-v42.0", version:"v42.0", date:"2026-12-28",
    title:"Dental and Surgical Vietnam: new Sales home",
    summary:"Visits, customer photos, tender priorities and monthly KPIs are on one screen. Data entry forms and photo rules stay the same.",
    items:[
      { type:"new", icon:"✓", title:"Today and the whole week", text:"The app opens on <b>Trang Sales</b>: customers of the day with photo, plan, last visit and products in use. Tap <b>Tuần</b> to see the week, including days without a plan, and change the date of a visit." },
      { type:"new", icon:"✓", title:"Customer priorities by tender", text:"<b>Ưu tiên</b> lists hospitals in your own area whose contracts end soon or are open for bidding, with market size by product and MANI's current share." },
      { type:"new", icon:"✓", title:"KPIs by month", text:"Choose any month or <b>Cả năm</b>. Distributor sales are split by distributor and compared with the yearly target." },
      { type:"imp", icon:"✓", title:"Same forms, same rules", text:"Taking a photo, completing a visit, orders and new accounts open the forms you already use. To return to the previous layout, tap <b>Giao diện cũ</b>. The <b>Trang Sales</b> button brings the new home back." },
      { type:"fix", icon:"✓", title:"Correct finish date for new visits", text:"A new visit could receive the finish date of the task opened just before it, and was then listed as overdue. This no longer happens." }
    ]
  }),
  E({
    id:"2026-12-28-v41.9", version:"v41.9", date:"2026-12-28",
    title:"Surgical Vietnam: 27 customers have updated names",
    summary:"27 northern hospitals now use their current names. Visit history, contacts and the person in charge are unchanged.",
    items:[
      { type:"imp", icon:"✓", title:"Current hospital names", text:"For example, the former Bac Giang Provincial General Hospital is now <b>Bệnh viện Đa khoa Bắc Ninh số 1 (ĐK tỉnh Bắc Giang cũ)</b>. Past visits, presentations and contacts follow the new name automatically." }
    ]
  }),
  E({
    id:"2026-12-28-v41.8", version:"v41.8", date:"2026-12-28",
    title:"Surgical Vietnam: Viet Ha and Thang have their own territories from 4 January 2027",
    summary:"Each customer in the North has one person in charge from 4 January 2027. Visit history stays under the person who made the visit.",
    items:[
      { type:"new", icon:"✓", title:"One person in charge of each customer", text:"From <b>4 January 2027</b>, customer lists, Working Map and account selection show only your own customers. Hanoi is divided by hospital, and each other province belongs to one person. Until 3 January, Viet Ha and Thang still share the North." },
      { type:"imp", icon:"✓", title:"History is unchanged", text:"Past visits, orders and presentations stay under the person who recorded them. Open a customer to see its full history." },
      { type:"imp", icon:"✓", title:"Manipler in Da Nang", text:"Khang is in charge of Manipler in Da Nang with the distributor An Tam. Knives and sutures in Da Nang move to Thang from 4 January 2027." }
    ]
  }),
  E({
    id:"2026-12-28-v41.7", version:"v41.7", date:"2026-12-28",
    title:"Faster data loading, and nothing is lost when your sign-in expires",
    summary:"The CRM server answers faster, and entries waiting on your device are sent after you sign in again.",
    items:[
      { type:"imp", icon:"✓", title:"Faster to open and refresh", text:"The server now prepares the data in the background, so opening the CRM, refreshing and searching take less waiting. Changes typed directly in the Google Sheet also appear in the CRM within about one or two minutes, including changes to a single cell." },
      { type:"imp", icon:"✓", title:"Entries stay on your device if your sign-in expires", text:"Tasks, photos, orders and other tasks that have not been sent yet are kept on your phone or computer. Sign in with your company e-mail and the CRM sends them automatically." }
    ]
  }),
  E({
    id:"2026-12-27-v41.6", version:"v41.6", date:"2026-12-27",
    title:"Weekly report: the test copy also needs complete information",
    summary:"Send me a test now follows the same check as sending the weekly report.",
    items:[
      { type:"imp", icon:"✓", title:"The test copy checks the report first", text:"All teams: if a task of this week has no update or next week has a working day without a plan, <b>Send me a test</b> shows the missing items and no e-mail is sent. Complete them, then click <b>Check again</b>. The monthly report is not affected." }
    ]
  }),
  E({
    id:"2026-12-27-v41.5", version:"v41.5", date:"2026-12-27",
    title:"Weekly report: the PDF also needs complete information",
    summary:"Download PDF now follows the same check as sending the weekly report, and the sender always receives a copy of the e-mail.",
    items:[
      { type:"imp", icon:"✓", title:"Download PDF checks the report first", text:"All teams: if a task of this week has no update or next week has a working day without a plan, <b>Download PDF</b> shows the missing items instead of a file. Complete them, then click <b>Check again</b>. The monthly report is not affected." },
      { type:"imp", icon:"✓", title:"A copy for the sender", text:"When you send the weekly or monthly report, you receive the same e-mail in your own company mailbox, so you can see exactly what your managers see." }
    ]
  }),
  E({
    id:"2026-12-26-v41.4", version:"v41.4", date:"2026-12-26",
    title:"Weekly report: no task left out, always Monday to Sunday",
    summary:"Tasks with a revised deadline now appear in the weekly report, and the report period is always a full week.",
    items:[
      { type:"fix", icon:"✓", title:"Tasks with a revised deadline", text:"An other task whose deadline was moved was missing from <b>This week</b> and <b>Next week</b>, because the report used the old deadline. The report now uses the revised deadline." },
      { type:"fix", icon:"✓", title:"Report period", text:"Pick any date in <b>Send report</b>: the period becomes Monday to Sunday of that week. <b>Next week</b> in the e-mail is now the same week that CRM checks before sending." }
    ]
  }),
  E({
    id:"2026-12-26-v41.3", version:"v41.3", date:"2026-12-26",
    title:"Ongoing tasks: add the result of each week",
    summary:"A task carried over from last week needs a result for this week before the weekly report can be sent. The update date is added for you.",
    items:[
      { type:"imp", icon:"✓", title:"Weekly result with the update date", text:"When the report is incomplete, click <b>Update</b> on an other task marked <b>no result for this week</b>: CRM adds a line with today's date under the earlier result, for example <b>[Update 25/12]</b>. Type this week's result after it and save. Changing only the % or the status is not enough." }
    ]
  }),
  E({
    id:"2026-12-26-v41.2", version:"v41.2", date:"2026-12-26",
    title:"Weekly report: update this week's tasks and plan next week before sending",
    summary:"All teams: the weekly report can be sent only when this week's tasks are updated and next week has a task on every working day. E-mail and PDF now have the same layout for every team.",
    items:[
      { type:"new", icon:"✓", title:"This week's tasks must be updated", text:"Visits up to today need a result and a final status (Completed, Cancel or Stop). Other tasks need a result and progress; a task carried over from last week needs at least one update this week. CRM lists each missing task with an <b>Update</b> button." },
      { type:"imp", icon:"✓", title:"Next week's plan for every team", text:"Eyeless, Thailand Surgical and Thailand Dental now have the same check as Dental and Surgical: a working day next week with no task blocks sending. Thailand teams: for a day off, add an other task named <b>Leave</b>." },
      { type:"imp", icon:"✓", title:"One report layout", text:"The weekly report e-mail and PDF use the same 7 columns for every team, with full names, and one header row on each PDF page." }
    ]
  }),
  E({
    id:"2026-12-25-v41.1", version:"v41.1", date:"2026-12-25",
    title:"Mark your leave on CRM",
    summary:"Dental, Surgical and Eyeless (Vietnam): mark days off on the calendar. Days off count as planned days when the weekly report is sent.",
    items:[
      { type:"new", icon:"✓", title:"Leave button", text:"Calendar ▸ <b>Nghỉ phép</b> (phone: bottom of the calendar or More): pick the first and last day off and an optional note. The days show on the calendar; click a card to change or remove it. Team leaders and managers can enter leave for a team member." },
      { type:"imp", icon:"✓", title:"Weekly report", text:"Days off have their own section in the weekly report (this week and next week) and count as <b>planned</b> in the check that every working day has a task. The list of missing days now has a <b>Nghỉ phép</b> button for each day. If the whole next week is leave, no field-visit plan is asked." }
    ]
  }),
  E({
    id:"2026-12-23-v40.8", version:"v40.8", date:"2026-12-23",
    title:"Weekly report needs a task on every working day + daily activity e-mail",
    summary:"Dental and Surgical (Vietnam): the weekly report can only be sent when every working day of this week and next week has at least 1 task on CRM. Team leaders get a daily activity e-mail every morning.",
    items:[
      { type:"new", icon:"✓", title:"Every working day needs a task", text:"Before sending the weekly report, CRM checks every working day (MMH working calendar) of this week and next week. A day with no task (field visit, call, other task, presentation or business trip) blocks sending: the app lists the days with an <b>Add task</b> button for each, then <b>Check again</b>. TBD rows and cancelled tasks do not count." },
      { type:"new", icon:"✓", title:"Daily activity e-mail", text:"Every working morning the system e-mails a summary of the previous working day per salesperson (what was done, results, points to follow up, empty days, today's plan): Surgical to Giang, Dental to Tuyen." }
    ]
  }),
  E({
    id:"2026-12-18-v40.7", version:"v40.7", date:"2026-12-18",
    title:"Team meeting: Friday brief on field visits and next week's plan",
    summary:"Every Friday at about 7:00 the CRM bot writes a brief for each Surgical and Dental PIC and puts it in Team meeting ▸ Field visits & plan.",
    items:[
      { type:"new", icon:"✓", title:"Meeting brief", text:"Results since last Saturday (visits, customers, feedback to handle, priority tender customers, estimated sales), the <b>plan for next week</b> as entered in the CRM (visits, product presentations, business trips) and the points to settle in the meeting. The team leader also gets it by e-mail." }
    ]
  }),
  E({
    id:"2026-12-17-v40.6", version:"v40.6", date:"2026-12-17",
    title:"Tasks not updated: only tasks due from 15 Dec 2026",
    summary:"Old customer tasks due before 15/12/2026 that were never closed no longer count as \"not updated\": they are left out of the red button, the 7:00 warning email and the KBI deduction.",
    items:[
      { type:"fix", icon:"✓", title:"Old tasks are not counted", text:"Only tasks due on or after 15/12/2026 (the day the rule started) appear in <b>Not updated</b>. Minus points already written to the KBI file for older tasks are removed automatically." }
    ]
  }),
  E({
    id:"2026-12-14-v40.5", version:"v40.5", date:"2026-12-14",
    title:"Manager assistant: sign in with an email code",
    summary:"The Manager assistant page now signs in the same way as the CRM: company email, then the 6-digit code from the email, once on each device.",
    items:[
      { type:"imp", icon:"✓", title:"No password on the Manager assistant", text:"Enter your company email, tap <b>Send sign-in code</b> and type the 6-digit code. The device remembers you; if you are already signed in to the CRM on this browser, the page opens directly." }
    ]
  }),
  E({
    id:"2026-12-14-v40.4", version:"v40.4", date:"2026-12-14",
    title:"Sign in with an email code only",
    summary:"No more passwords: enter your company email, type the 6-digit code from the email once on each device, and the device remembers you.",
    items:[
      { type:"imp", icon:"✓", title:"One code per device", text:"The sign-in screen now asks only for your email and sends a 6-digit code. After you enter it, this device stays signed in (renewed automatically while you use the CRM). Report Hub, Tender Map and Tender Result on the same browser share the sign-in." },
      { type:"imp", icon:"✓", title:"No password prompts", text:"The \"Create a sign-in password\" prompt and the password item in your name menu are removed." }
    ]
  }),
  E({
    id:"2026-12-11-v40.3", version:"v40.3", date:"2026-12-11",
    title:"New accounts: impact and estimated sales",
    summary:"New-account / new-SKU cases now record the channel, quantities, estimated MMH sales for the fiscal year, context, activities, key stakeholder and key success factor.",
    items:[
      { type:"new", icon:"✓", title:"Step 7 — impact and estimated sales", text:"In the new-account form choose <b>Public tender</b> (award date, contract validity, contract quantity) or <b>Private purchase</b> (monthly usage per SKU). The app estimates MMH sales in USD from the start month to the end of the fiscal year. Required before sending for approval." },
      { type:"new", icon:"✓", title:"Context and key stakeholder", text:"Short context, main activities, the most influential person (picked from the account CBC) and the key success factor go into the approval e-mail." },
      { type:"imp", icon:"✓", title:"Case list", text:"Each case shows the estimated sales; hover a case to read its context and success factor." }
    ]
  }),
  E({
    id:"2026-12-11-v40.2", version:"v40.2", date:"2026-12-11",
    title:"Tasks not updated + field work summary on the KPI page",
    summary:"A red button lists CRM tasks past their date that are not updated; the weekly / monthly field work summary is on the KPI page and written every Saturday at 16:00.",
    items:[
      { type:"new", icon:"✓", title:"Tasks not updated", text:"When a customer task (visit, call, message) or an other task is past its date and not Completed, the red <b>Not updated</b> button shows on the top bar (phone: More ▸ Tasks not updated) ⇒ <b>Update</b>: add the result, move the date, or cancel. A reminder shows once a day." },
      { type:"imp", icon:"✓", title:"7:00 email and KBI (Vietnam teams)", text:"CRM tasks not updated are added to the 7:00 overdue email. From 15 Dec 2026 each CRM task past its date without an update deducts 1 KBI point of the month, the same rule as Report Hub. Not done in time ⇒ move the date before it is due." },
      { type:"new", icon:"✓", title:"Field work summary (Dental · Surgical)", text:"At the bottom of <b>KPIs & Targets</b>: week / month / quarter summary per person (visits, customers, feedback, estimated sales, priority tender hospitals). Written every Saturday at 16:00; the team leader also gets it by email once sending is switched on." }
    ]
  }),
  E({
    id:"2026-12-11-v40.1", version:"v40.1", date:"2026-12-11",
    title:"Assign and remind tasks from managers",
    summary:"Managers and team leads assign tasks to sales in every team; sales get an email from the assigner and a notification on the CRM, with daily reminders until done.",
    items:[
      { type:"new", icon:"✓", title:"Assign a task", text:"Managers: click <b>Assign</b> on the top bar (phone: More ▸ Assign · assigned tasks) ⇒ <b>New task</b> ⇒ choose one or more sales, type, due date, customer, details ⇒ <b>Assign</b>. Each person gets an email from you and a notification in <b>Mentions</b>." },
      { type:"new", icon:"✓", title:"Done, message, remind", text:"Sales: <b>Assigned</b> ⇒ <b>Done</b> with the result (the assigner gets an email) or <b>Message</b>. Managers: <b>Assigned by me</b> shows seen / done; <b>Remind</b> sends a reminder again." },
      { type:"new", icon:"✓", title:"Morning reminders", text:"Tasks due today, tomorrow or overdue are reminded every morning (Mon–Sat) by email and notification. The Thailand teams get everything in English." }
    ]
  }),
  { id:"2026-12-11-v40.0", version:"40.0", date:"2026-12-11", title:"Mang tài sản ra khỏi công ty ngay trên CRM",
    summary:"Sales Dental, Surgical, Eyeless đề xuất mang tài sản ra ngoài và theo dõi duyệt trên CRM, giống Report Hub.",
    items:[{ type:"new", title:"Nút Tài sản", text:"Bấm Tài sản trên thanh trên cùng (điện thoại: Thêm ▸ Mang tài sản ra ngoài) ⇒ chọn ngày, mục đích, tài sản ⇒ Gửi đề xuất. Người duyệt nhận email như khi làm trên file.", img:"" }],
    en:{ title:"Take assets out of the office from the CRM", items:[{ title:"Assets button", text:"Click Assets on the top bar (phone: More ▸ Take assets out) ⇒ pick dates, purpose, assets ⇒ Send proposal. The approver gets the same email as from the file." }] } },
  E({
    id:"2026-12-10-v39.9", version:"v39.9", date:"2026-12-10",
    title:"KPI pages: small rates shown correctly everywhere",
    summary:"Rates below 10% (e.g. Message Inquiry Rate 0.03%) keep 2 decimals on the KPI page, Total KPI and Working Map; calculations use the exact value.",
    items:[
      { type:"fix", icon:"✓", title:"2 decimals for small rates", text:"<b>KPI</b>, <b>Total KPI</b> and the KPI rings on <b>Working Map</b> ⇒ actuals and targets below 10% show 2 decimals instead of 0%." }
    ]
  }),
  E({
    id:"2026-12-08-v39.8", version:"v39.8", date:"2026-12-08",
    title:"KPI report: small rates shown correctly",
    summary:"Targets and actuals in % below 10% (e.g. Message Inquiry Rate 0.30%) are no longer rounded to 0%.",
    items:[
      { type:"fix", icon:"✓", title:"2 decimals for small rates", text:"<b>Monthly / quarterly KPI report</b> ⇒ targets and actuals below 10% show 2 decimals." }
    ]
  }),
  E({
    id:"2026-12-04-v39.7", version:"v39.7", date:"2026-12-04",
    title:"Monthly report as PowerPoint (Surgical Vietnam)",
    summary:"Team leaders and managers can export the monthly report as a short English PowerPoint, with all figures loaded automatically.",
    items:[
      { type:"new", icon:"+", title:"PowerPoint button", text:"<b>Send a report</b> ▸ Monthly report ▸ <b>PowerPoint</b>: pick the month ▸ <b>Load data</b>. Six slides: Summary · Forecast · Tenders · Tender list · Field work &amp; events · KPI, in the MMH meeting-deck style." },
      { type:"new", icon:"#", title:"Data from every system", text:"Sales and forecast from Turnover, FY estimate from Tender Map, tender results from muasamcong and the distributor tender files, visits / presentations / new accounts from the CRM, and the KPI table." },
      { type:"imp", icon:"=", title:"Short text you can edit", text:"Results, plan and priorities are written from the data; edit them (one line = one bullet) before clicking <b>Create PowerPoint</b>. Your edits are kept for the month." }
    ]
  }),
  E({
    id:"2026-12-04-v39.6", version:"v39.6", date:"2026-12-04",
    title:"Team meeting (Surgical): tender figures now match Tender Map",
    summary:"The tender part of the team meeting uses exactly the same rules as the Tender Map sales estimate and tender follow-up.",
    items:[
      { type:"fix", icon:"=", title:"Same 4 figures as Tender Map", text:"<b>Team meeting</b> ▸ Tenders: <b>Secured · won</b> (incl. new wins), <b>Bidding · if won</b>, <b>Expected · Sales updated</b> and <b>Not updated</b> (contract ends in the FY) are calculated as in Tender Map, so both apps show the same numbers." },
      { type:"imp", icon:"#", title:"Packages by stage", text:"The FY tender box and the summary list followed packages by stage (bidding, won, lost, quotation…) — the same counts as the stage buttons in Tender Map ▸ Tender follow-up." }
    ]
  }),
  E({
    id:"2026-12-04-v39.5", version:"v39.5", date:"2026-12-04",
    title:"Team meeting (Surgical · Dental Vietnam): any period, clearer tender and field-visit figures",
    summary:"The meeting is no longer tied to a week: pick any From – To period and the app summarises forecast, tenders and field visits for it.",
    items:[
      { type:"new", icon:"📅", title:"Meet any time", text:"<b>Team meeting</b> ▸ pick <b>From – To</b>, or press <b>Since last meeting</b> · <b>Last 7 days</b> · <b>This month</b> · <b>Since start of FY</b>. Periods may overlap. The plan column covers the 7 days after the end date." },
      { type:"new", icon:"€", title:"Tenders in 4 separate figures", text:"<b>Sales opportunities</b>: ① secured sales (running contracts + new wins, and how many Sales have followed up) · ② distributor bids awaiting results and their value if won · ③ Sales expectation entered on Tender Map (hospitals, opportunities, estimate) · ④ FY wins / losses, win rate and quantities won. Bids opened and results in the period show the number of bidders and the distributor's price rank." },
      { type:"imp", icon:"⌖", title:"Field visits at a glance", text:"<b>Field visits</b>: customers met, public vs private hospitals, focus products, product presentations and new account / SKU proposals in the period. Customer feedback stays in the visit details." }
    ]
  }),
  E({
    id:"2026-12-02-v39.4", version:"v39.4", date:"2026-12-02",
    title:"New account / New SKU: visits before September count as care history",
    summary:"A case confirmed in this FY can be sent when the account was visited in the months before 1 September.",
    items:[
      { type:"fix", icon:"✓", title:"Care history from earlier months", text:"<b>New accounts & SKU</b> ▸ new case: the app now also reads your visits of the 12 months before the FY start. Example: visits in August, distributor confirmed in October ⇒ <b>Weekly report: n visit(s)</b> and the case can be sent." }
    ]
  }),
  E({
    id:"2026-12-02-v39.3", version:"v39.3", date:"2026-12-02",
    title:"KPIs on the app now match the company KPI file",
    summary:"KPI & Targets shows the same targets, weights, actuals and scores as the MMH KPI FY68 file, and refreshes itself every 2 minutes.",
    items:[
      { type:"fix", icon:"%", title:"Quarter and FY results are correct", text:"<b>KPI & Targets</b> ▸ <b>Quarter</b> / <b>FY to date</b>: distributor sales (F codes) are cumulative, so the app now takes the latest month instead of adding the months up; KBI is the average of the months." },
      { type:"fix", icon:"⚖", title:"Same weights as the KPI file", text:"Weights of every sales PIC now follow the KPI file, and each PIC has the <b>KBI</b> row ⇒ the total score is the same as in the KPI file." },
      { type:"imp", icon:"↻", title:"Near real time", text:"While the KPI page is open it reads the numbers again every 2 minutes (shown as <b>Data at hh:mm</b>)." }
    ]
  }),
  E({
    id:"2026-11-23-v39.2", version:"v39.2", date:"2026-11-23",
    title:"Faster saving for every team · follow-up on the calendar · orders linked to New account & SKU",
    summary:"Saving a task no longer waits for the KPI file. Thailand: a visit can show its follow-up days on the calendar. Thailand Dental: an order from a visit can open the New account & SKU case by itself.",
    items:[
      { type:"imp", icon:"⚡", title:"Saving is much faster (all teams)", text:"Each saved task used to wait while the server also updated the company KPI file, and several saves in a row could end with <b>The system is busy</b>. Now the task is saved alone; the KPI file is updated once in the background after all your changes are sent.", img:"" },
      { type:"fix", icon:"↻", title:"Waiting-to-save list", text:"Changes of a new task that is not saved yet now simply <b>wait for the new task</b> instead of showing an error; when the new task is saved they are sent by themselves. <b>Retry all</b> retries every item; items that failed before are retried once when you open the app.", img:"" },
      { type:"new", icon:"▤", title:"Follow up until (Thailand)", text:"Task form ▸ <b>Follow up until</b>: e.g. visit on 18/11, follow-up until 30/11 ⇒ the calendar shows the task on every day from 18 to 30/11 with “Follow-up 18/11→30/11”.", img:"" },
      { type:"new", icon:"⇄", title:"Order ⇄ New account & SKU (Thailand Dental)", text:"<b>Order from this visit</b> ▸ choose <b>New account</b> or <b>New SKU</b> (the app suggests one from the order history). After the order is saved, a draft New account &amp; SKU case is created from it — add the distributor confirmation and send. In the case form, <b>Fill from an order</b> fills the date, distributor, SKU × qty and order No.", img:"" }
    ]
  }),
  E({
    id:"2026-11-22-v39.1", version:"v39.1", date:"2026-11-22",
    title:"Weekly and monthly reports are sent from your own Gmail",
    summary:"Reports no longer go out from the shared system account, so the daily e-mail limit no longer blocks them.",
    items:[
      { type:"imp", icon:"✉", title:"Sent from your own mailbox", text:"<b>Send report</b> ▸ <b>Send</b> works as before. The first time, Google asks once to let MMH CRM send e-mail for you: pick your company account and press <b>Allow</b>. The report then goes out from your own Gmail and stays in your Sent folder; replies go to your @mani.inc address. If Google is not allowed or fails, the system sends it as before.", img:"" }
    ]
  }),
  E({
    id:"2026-11-21-v39.0", version:"v39.0", date:"2026-11-21",
    title:"Team meeting: pick the period, zoom, product mix, VND / USD",
    summary:"Pick the meeting period (from – to, no overlap with saved periods), zoom the page for the TV, see the product mix by type and code, and switch estimated sales between VND and USD.",
    items:[
      { type:"new", icon:"▦", title:"Meeting period from – to", text:"<b>Weekly meeting</b> ▸ pick <b>From</b> and <b>to</b>. Saved periods cannot overlap: a new period starts the day after the last saved one. Results follow the period; the plan is always next week.", img:"" },
      { type:"new", icon:"⤢", title:"Zoom for the TV", text:"<b>A− / A+</b> next to the save status (or − / + keys in full screen) makes the page larger or smaller.", img:"" },
      { type:"new", icon:"≡", title:"Product mix and VND / USD", text:"<b>Sales opportunities</b>: share of estimated sales by product type with every code and quantity; switch <b>VND / USD</b> (fixed rate 26,000).", img:"" }
    ]
  }),
  E({
    id:"2026-11-21-v38.9", version:"v38.9", date:"2026-11-21",
    title:"Team meeting minutes are e-mailed automatically on Saturday 16:00",
    summary:"The Surgical and Dental team meeting minutes are sent automatically to Tuyen san (CC Ha san) every Saturday at 16:00.",
    items:[
      { type:"new", icon:"✉", title:"Automatic minutes e-mail", text:"Every Saturday at 16:00 the system sends the week's minutes (summaries + meeting notes) to Tuyen san, CC Ha san. If someone already pressed <b>Send minutes</b> that week, Saturday is skipped. Opening the team meeting page keeps the saved summary up to date.", img:"" }
    ]
  }),
  E({
    id:"2026-11-21-v38.8", version:"v38.8", date:"2026-11-21",
    title:"Team meeting: clearer summaries",
    summary:"Summaries on the team meeting page and in the minutes e-mail now use bold headings with sub-points.",
    items:[
      { type:"imp", icon:"≡", title:"Bold headings, one point per line", text:"<b>Weekly meeting</b>: each summary line has a bold heading and its details as sub-points (stage moves, estimated sales by stage, visits by PIC…). The minutes e-mail uses the same layout. \"Latest forecast explanation\" is removed; month figures show <b>Actual sales</b>.", img:"" }
    ]
  }),
  E({
    id:"2026-11-21-v38.7", version:"v38.7", date:"2026-11-21",
    title:"Team meeting minutes e-mail in plain English",
    summary:"The team meeting minutes e-mail is now a short, formal letter in English.",
    items:[
      { type:"imp", icon:"✉", title:"Plain, formal minutes e-mail", text:"<b>Weekly meeting</b> ▸ <b>Send minutes</b>: \"Dear Tuyen san, This is the summary of …\", then for each part <b>Results this week</b>, <b>Plan for next week</b> and <b>Meeting notes</b> as short bullet points. No colours, no tables.", img:"" }
    ]
  }),
  E({
    id:"2026-11-21-v38.6", version:"v38.6", date:"2026-11-21",
    title:"Team meeting: automatic weekly summary, notes per PIC, Thursday reminder",
    summary:"Each part of the Surgical / Dental team meeting now writes \"This week's results\" and \"Plan for next week\" by itself from the CRM and Tender Map. In the meeting you only take notes, per PIC, autosaved and shared with the team.",
    items:[
      { type:"new", icon:"≡", title:"Automatic results and plan", text:"<b>Weekly meeting</b> ▸ each part shows <b>This week's results</b> (stage moves on Tender Map, new packages / results, estimated sales by stage, new accounts / SKUs, orders, visits, trips, presentations) and <b>Plan for next week</b>. Nothing to fill in beforehand.", img:"" },
      { type:"imp", icon:"✎", title:"Meeting notes per PIC, autosaved", text:"The right column has a <b>General</b> box and one box per PIC (area). Notes save to the server a few seconds after you type; others see them when they open the page.", img:"" },
      { type:"imp", icon:"▸", title:"Cleaner layout", text:"Detailed tables (distributor cards, opportunity list by PIC, visit list) are folded under <b>Details</b>; click to open. Last week's plan is shown above for comparison.", img:"" },
      { type:"new", icon:"⏰", title:"Reminder before the Friday meeting", text:"On Thursday and Friday morning a small card lists what to update first (visits without a result, no plan for next week, opportunities not updated for 30+ days) ▸ <b>Open the team meeting</b>.", img:"" }
    ]
  }),
  E({
    id:"2026-11-20-v38.5", version:"v38.5", date:"2026-11-20",
    title:"Team meeting: view by PIC, distributor cards, sales opportunities by channel, presentations",
    summary:"The Surgical team meeting now shows each PIC's role, one card per distributor with actual sales to date, sales opportunities split into public and private channels with new accounts marked, a presentations part and larger note boxes. Dental uses the same layout plus distributor support orders.",
    items:[
      { type:"new", icon:"👤", title:"View by PIC", text:"<b>Weekly meeting</b> ▸ <b>View</b> Whole team or one PIC (role · area · distributors). Every part follows the choice; the saved minutes and the e-mail always cover the whole team.", img:"" },
      { type:"imp", icon:"▦", title:"Forecast: one card per distributor", text:"Each distributor shows the month, <b>actual to date</b> (invoiced to the distributor, Turnover file), to date and full FY, plus a 12-month chart: dark = actual, light = forecast, line = budget.", img:"" },
      { type:"new", icon:"◎", title:"Sales opportunities (was Tenders)", text:"Tiles: estimated sales (public · private · new), MANI wins this FY, new packages this week, new accounts. Tabs <b>Public</b> · <b>Private</b>, PIC first, sorted by funnel (lost in red on top, then won / bidding, quotation, early steps). Approved new accounts / new SKUs are always marked with what they bought since approval.", img:"" },
      { type:"new", icon:"▤", title:"Presentations and Dental orders", text:"New part <b>Product presentations</b> (this week with review, plan for the next 2 weeks). Dental adds <b>Distributor support orders</b> (confirmed / waiting for HOD, by PIC and distributor).", img:"" },
      { type:"imp", icon:"✎", title:"Bigger note boxes, nothing lost", text:"Done · Meeting notes · Next week boxes are larger. Switching parts, tabs, weeks or full screen keeps what you typed; Save stores every part.", img:"" }
    ]
  }),
  E({
    id:"2026-11-20-v38.4", version:"v38.4", date:"2026-11-20",
    title:"Faster start on phones, cleaner top bar, no more wrong \"unsaved text\" bar",
    summary:"The app opens faster on phones, the top bar on phones keeps only the essentials, and the yellow \"unsaved text\" bar no longer shows text you already saved. Update notices no longer pop up.",
    items:[
      { type:"fix", icon:"✓", title:"No more wrong \"unsaved text\" bar", text:"After you save a new field visit, the yellow bar <b>Unsaved text … Restore / Discard</b> no longer appears the next time you press <b>Add task</b>. It only shows when you really closed a form with text you had not saved, and it now shows the beginning of that text.", img:"" },
      { type:"imp", icon:"⚡", title:"Faster start on phones", text:"On phones the app opens straight on your calendar (Working Map is under <b>More ▸ Working Map</b>). Saved data on the phone is used even when the phone storage answers slowly, and app files are reused instead of downloaded again.", img:"" },
      { type:"imp", icon:"▭", title:"Cleaner top bar on phones", text:"The top bar keeps the logo, <b>Search</b>, <b>Mentions</b> and your name. Working Map, Manager assistant, Guide, Shared calendar and Report stats are under <b>More</b>. Date boxes on iPhone no longer run past the right edge.", img:"" },
      { type:"imp", icon:"–", title:"Update notices no longer pop up", text:"The \"What's new\" pop-up and button are removed. The version number at the bottom of the side menu still opens the list of updates.", img:"" }
    ]
  }),
  E({
    id:"2026-11-20-v38.3", version:"v38.3", date:"2026-11-20",
    title:"Thailand: other tasks show on every working day, Done keeps the dates",
    summary:"Other tasks now appear on every day from start to due date, marking a task Done no longer moves it to today, and finishing several tasks at once no longer shows \"The system is busy\".",
    items:[
      { type:"imp", icon:"↔", title:"A task shows on every day you work on it", text:"<b>Work calendar</b> ▸ an other task from 8/10 to 10/10 now shows on 8, 9 and 10/10 (label <b>8/10→10/10</b>), not only on the due date. Tasks longer than a month show on the start and due dates. The Other tasks box counts each task once.", img:"updates/v38.3/calendar-span.jpg" },
      { type:"fix", icon:"!", title:"Done: choose the finish date", text:"Click the task ▸ <b>Done</b> ▸ <b>Finished on</b>: <b>Due date</b> · <b>Today</b> · <b>Other date</b> ▸ <b>Save</b>. When the due date has passed, the due date is chosen for you, so the task stays where it was. In the overdue list, <b>✓ Completed</b> also keeps the task's own dates.", img:"updates/v38.3/finished-on.jpg" },
      { type:"fix", icon:"!", title:"No more \"The system is busy\" when finishing many tasks", text:"Tick several tasks Done in a row: the app now saves them one after another and retries by itself when the Google Sheet is busy. You only see a red message if a task really cannot be saved." }
    ]
  }),
  E({
    id:"2026-11-20-v38.2", version:"v38.2", date:"2026-11-20",
    title:"Surgical Vietnam: one weekly meeting for the whole team",
    summary:"Weekly meeting of the Surgical Vietnam team is now one page for the team: Forecast · Tenders · Field visits & plan · Other matters, with last week's plan, notes anyone can write, full screen, and a formal minutes e-mail to Ms Tuyen (CC Ms Ha).",
    items:[
      { type:"new", icon:"+", title:"One page, four parts", text:"Open <b>Weekly meeting</b> (Surgical VN) ▸ the page shows <b>1. Forecast</b> (month, to date and full FY vs budget, by distributor and product, plus the forecast explanation of the Turnover file) · <b>2. Tenders</b> (packages followed, milestones in 14 days, new results) · <b>3. Field visits</b> (this week and next week's plan for Viet Ha and Khang) · <b>4. Other matters</b>." },
      { type:"new", icon:"+", title:"Last week's plan and notes for each part", text:"Each part shows the plan agreed last week, then boxes <b>Done since last week</b> · <b>Meeting notes</b> · <b>Plan for next week</b>. Anyone in the team can write; press <b>Save</b>. <b>Full screen</b> shows the page on the TV, ← → switches parts." },
      { type:"new", icon:"+", title:"Send the minutes", text:"Press <b>Send minutes</b> ▸ check To (Ms Tuyen) and CC (Ms Ha) ▸ preview ▸ <b>Send e-mail</b> ▸ <b>Confirm and send</b>. The e-mail opens with \"Dear chị Tuyên\" and lists the 4 parts with figures and notes. <b>Per PIC</b> brings back the old screen." }
    ]
  }),
  E({
    id:"2026-11-19-v38.1", version:"v38.1", date:"2026-11-19",
    title:"Completing a task keeps its dates",
    summary:"A task that runs over several days (e.g. start 15/11, finish 17/11) now keeps its start and finish dates when you mark it Completed — it stays on the 15th in the calendar.",
    items:[
      { type:"fix", icon:"!", title:"Start and finish dates stay as planned", text:"Open a task ▸ set <b>Completed</b> ▸ <b>Save</b>. The start date and the finish date no longer jump to today. Under the status you can still pick <b>Today</b> or <b>Another date</b> if the task really ended on a different day." }
    ]
  }),
  E({
    id:"2026-11-19-v38.0", version:"v38.0", date:"2026-11-19",
    title:"Thailand: new field-visit tasks save again, save messages in English",
    summary:"Adding a field-visit task could stop with \"the operation is not supported on a range with a filtered-out row\" when the CUSTOMER TASK sheet had a filter on. The server now saves even with a filter, and the saving messages are in English for the Thailand teams.",
    items:[
      { type:"fix", icon:"!", title:"Tasks waiting to save: tap Retry now", text:"If the chip at the bottom still shows items not saved, tap it ▸ <b>Retry now</b> on each task. The task is written to Google Sheet and shows again on the calendar." },
      { type:"fix", icon:"!", title:"Saving messages in English", text:"The <b>Waiting to save to Google Sheet</b> box, its buttons (<b>Retry now</b> · <b>Discard</b>) and the note <b>Google Sheet changed — updating…</b> are now in English for the Thailand teams." }
    ]
  }),
  E({
    id:"2026-11-19-v37.9", version:"v37.9", date:"2026-11-19",
    title:"Field photo: typing is kept, photo shows right after upload",
    summary:"Fixes in the field-visit photo of a task: sending the photo no longer clears what you typed, the photo you just took shows at once, and retaking / deleting a photo works in the installed app.",
    items:[
      { type:"fix", icon:"!", title:"Send photo now keeps your text", text:"Open a task ▸ type the Task Result, Next action… ▸ take a photo ▸ <b>✓ Send photo now</b>. The form now keeps everything you typed (before, it was cleared and the app then said there was unsaved text). Tap <b>Update to Sheet</b> to save the text.", img:"updates/v37.9/retake.jpg" },
      { type:"fix", icon:"!", title:"The photo no longer looks empty", text:"Right after upload Drive needs a few minutes to make the preview, so the photo box was grey and looked unsaved. The photo you just took now shows from your phone; when only Drive has it, the box says <b>Photo saved on Drive</b> with <b>Open photo</b> and loads again by itself.", img:"updates/v37.9/preview.jpg" },
      { type:"fix", icon:"!", title:"Retake and delete ask on the form", text:"<b>Retake photo</b> and the bin icon now ask on the form (<b>Take new photo</b> / <b>Delete photo</b> · <b>Cancel</b>). Before, the installed app blocked the browser's question box, so the new photo was silently dropped.", img:"" }
    ]
  }),
  E({
    id:"2026-11-19-v37.8", version:"v37.8", date:"2026-11-19",
    title:"KPI: supported sales capped at 130% (process KPI)",
    summary:"KPI pages now follow the KPI rule exactly: <b>Result</b> KPIs (distributor and new-product sales, codes F) have no cap; every <b>Process</b> KPI — including supported sales C5–C7 — counts at most 130%.",
    items:[
      { type:"fix", icon:"!", title:"KPI & Targets: Result and Process split", text:"<b>KPIs & Targets</b> ▸ each PIC table now has two parts: <b>Result</b> (F codes, no cap) and <b>Process</b> (max 130%). A process KPI above 130% shows <b>130%</b> with a small <i>cap</i> mark (hover to see the actual %). The score uses the same rule as the KPI file: F codes are no longer capped, C5–C7 are.", img:"updates/v37.8/kpi.jpg" },
      { type:"fix", icon:"!", title:"Dashboard and weekly meeting use the same rule", text:"<b>Dashboard</b> ▸ <b>Sales</b>: supported sales and new accounts are listed under <b>Process · max 130%</b>, separate from distributor sales. The KPI table in the <b>Weekly meeting</b>, the KPI rings on the <b>Working Map</b> and the quarterly KPI report (FM02) apply the same 130% cap.", img:"updates/v37.8/dash.jpg" }
    ]
  }),
  E({
    id:"2026-11-18-v37.7", version:"v37.7", date:"2026-11-18",
    title:"Working Map: tenders on muasamcong for each account",
    summary:"Click a hospital on the <b>Working Map</b> and see its tenders on muasamcong straight away: open tenders, results and plans of the last 12 months, the latest packages. Names in the CRM stay as they are — a separate name table links each account to its buyer name on muasamcong.",
    items:[
      { type:"new", icon:"+", title:"Tenders of the account at a glance", text:"<b>Working Map</b> ▸ click an account ▸ the <b>Tenders on muasamcong</b> block shows open tenders, results and plans (12 months) and the 5 latest packages. <b>All packages · documents</b> opens the Tender Watch app on that buyer to download the files.", img:"updates/v37.7/tnd.jpg" },
      { type:"new", icon:"+", title:"Not sure of the name? Pick the right buyer", text:"When the name on muasamcong is only similar (e.g. a short name in the CRM), the block asks <b>Pick the right buyer name</b> ▸ click <b>Yes</b> on the right one. The choice is saved for everyone; <b>Not this one?</b> fixes a wrong automatic match.", img:"updates/v37.7/ask.jpg" },
      { type:"new", icon:"+", title:"Follow a tender in one click (Surgical VN)", text:"On an open tender or plan, click <b>Follow</b> ▸ the opportunity form opens with the package name, TBMT number and closing date filled in ▸ add products and save — it goes into Tender follow-up as usual.", img:"" }
    ]
  }),
  E({
    id:"2026-11-17-v37.6", version:"v37.6", date:"2026-11-17",
    title:"New: Manager assistant — ask about the sales work by voice",
    summary:"Directors, heads of department and team leaders get their own page: <b>speak, type or pick a question</b> and see the answer on screen — field visits, plans, business trips, orders, new accounts, weekly reports, photo alerts. Free, no token.",
    items:[
      { type:"new", icon:"+", title:"Ask by voice, typing or picking", text:"Click <b>Manager assistant</b> on the top bar (phone: <b>More ▸ Manager assistant</b>) ▸ tap the <b>microphone</b> and speak, type a question, or tap a ready question. The answer appears as a short summary and a table.", img:"updates/v37.6/pick.jpg" },
      { type:"new", icon:"+", title:"Status of all teams in one tap", text:"<b>Status of all teams</b> shows every team: today, visits this week, overdue tasks, trips, orders waiting, new accounts, weekly reports not sent, unusual photos. Click a line to see the details.", img:"updates/v37.6/overview.jpg" },
      { type:"new", icon:"+", title:"Per person and per team", text:"Pick a team and a person on the filter bar, or say the name, e.g. “Visits of Yong this week”. Click a person in the table to see each visit with result, feedback and next action.", img:"updates/v37.6/visits.jpg" }
    ]
  }),
  E({
    id:"2026-11-17-v37.5", version:"v37.5", date:"2026-11-17",
    title:"Report statistics: 2027 working calendar and new rules",
    summary:"The weekly report must be sent <b>on the last working day of the week</b> (MMH Vietnam / Thailand calendar, now with 2027). Monthly / quarterly KPI reports are no longer counted because you send them from your own mailbox.",
    items:[
      { type:"imp", icon:"↻", title:"Weekly report: send it on the last working day", text:"Deadline = the last working day of the week (working Saturdays and holidays from the MMH calendar). Sent on that day before 23:59 ⇒ <b>On time</b>; earlier ⇒ <b>Early</b>; after 23:59 ⇒ <b>Late</b>." },
      { type:"imp", icon:"↻", title:"Statistics count weekly reports only", text:"Report statistics (Admin / Director / HOD): the table and the Excel file count weekly reports only, with a new <b>Early</b> column; the 2026–2027 calendar is in the Work calendar sheet." }
    ]
  }),
  E({
    id:"2026-11-17-v37.4", version:"v37.4", date:"2026-11-17",
    title:"Weekly report: explain visit photos taken less than 15 minutes apart",
    summary:"Dental / Surgical / Eyeless Vietnam: if your week has visit photos at different customers taken less than 15 minutes apart, the CRM asks for a short explanation before the weekly report is sent. The explanation is part of the report e-mail.",
    items:[
      { type:"new", icon:"!", title:"Reliability warning before sending", text:"<b>Send report</b> ▸ <b>Send officially</b> ▸ the box <b>RELIABILITY WARNING</b> lists the photos (time, customer, minutes apart) ▸ check your data, write a <b>short explanation</b> ▸ <b>Confirm and send</b>. Without an explanation the report cannot be sent.", img:"updates/v37.4/photo_warn.jpg" },
      { type:"new", icon:"+", title:"Explanation in the weekly report e-mail", text:"The weekly report e-mail and PDF start with the warning block: the list of photos and your explanation (or “No explanation yet” when a manager sends it for you)." }
    ]
  }),
  E({
    id:"2026-11-17-v37.3", version:"v37.3", date:"2026-11-17",
    title:"Thailand teams: tag a colleague in a visit (@mention)",
    summary:"Visited a clinic together? Type <b>@</b> and pick the colleague. They get a notice under <b>Mentions</b> and the visit is added to their weekly report.",
    items:[
      { type:"new", icon:"+", title:"Type @ to tag", text:"In Task Result, Plan or Next action type <b>@</b> (or click <b>@ Tag</b>) ▸ pick a teammate ▸ save the task. The line <b>Tagged: …</b> shows who will be notified. The visit still counts once, for the person who logged it.", img:"updates/v37.3/tag.jpg" },
      { type:"new", icon:"+", title:"Notice and weekly report", text:"The tagged colleague sees the notice under <b>Mentions</b>; click it to open the task (read-only). The visit is also added to his / her weekly report as <b>Joint · logged by …</b>." }
    ]
  }),
  E({
    id:"2026-11-17-v37.2", version:"v37.2", date:"2026-11-17",
    title:"Business trip report: send the report e-mail from your own mailbox",
    summary:"After you save a business trip report, the CRM prepares the report e-mail — To the <b>Director</b>, CC the <b>head of department</b> and your <b>co-travelers</b>. You open Outlook / Gmail, paste and <b>send it yourself</b>; it no longer goes out from the system address. (Vietnam teams)",
    items:[
      { type:"new", icon:"+", title:"Send the report e-mail", text:"Calendar ▸ open the trip ▸ fill in the 3 sections ▸ <b>Save report</b> ⇒ a box shows To · CC · Subject and the content. Click <b>Outlook</b>, <b>Gmail</b> or <b>Mail app</b> (content is copied) ⇒ paste (Ctrl+V) ⇒ send ⇒ come back and click <b>Đã gửi</b>.", img:"updates/v37.2/gui-email.jpg" },
      { type:"imp", icon:"i", title:"See which trips have been e-mailed", text:"Re-open a trip with a report: not sent ⇒ <b>Soạn email báo cáo</b>; sent ⇒ the time it was sent and <b>Gửi lại email</b>. Cannot open your mailbox ⇒ <b>Không mở được hộp thư?</b> ▸ <b>Gửi thay</b>.", img:"" }
    ]
  }),
  E({
    id:"2026-11-17-v37.1", version:"v37.1", date:"2026-11-17",
    title:"Deleting an order without an order number",
    summary:"Some orders without an Order No. could not be deleted: <b>Delete order</b> kept failing and the order stayed in <b>Orders to be revised</b>. Fixed.",
    items:[
      { type:"fix", icon:"!", title:"Delete order works again", text:"Open the order ▸ <b>Delete order</b> ▸ <b>Delete</b>: the CRM now finds the order on the sheet by account, PIC and order date, even when other rows were added or removed above it." }
    ]
  }),
  E({
    id:"2026-11-17-v37.0", version:"v37.0", date:"2026-11-17",
    title:"Thailand Dental: sales orders, right from the visit",
    summary:"Record the order on the same page as the visit. Orders are written to the sheet <b>SALE ORDERS</b> and listed in the new <b>Orders</b> page.",
    items:[
      { type:"new", icon:"+", title:"Order from this visit", text:"Open a visit (or + New task) ▸ <b>Order from this visit</b> ▸ <b>+ Add order</b>: distributor, products (group, product / code, quantity, unit price THB), note ▸ <b>Save order</b>. Saving the task also saves the order.", img:"updates/v37.0/visit_order.jpg" },
      { type:"new", icon:"+", title:"Orders page", text:"Menu <b>Sales Result ▸ Orders</b>: orders, accounts, quantity and amount of the month, amount by distributor. Tap an order to edit or delete it, or <b>+ New order</b>.", img:"updates/v37.0/orders_tab.jpg" }
    ]
  }),
  E({
    id:"2026-11-17-v36.9", version:"v36.9", date:"2026-11-17",
    title:"Saving on iPhone no longer gets stuck",
    summary:"On some iPhones the list <b>Waiting to be saved to Google Sheet</b> kept spinning (“sending · tried 0 times”) and a photo could be removed as “no longer on this device”. Fixed.",
    items:[
      { type:"fix", icon:"!", title:"The queue keeps moving", text:"Tasks are sent before photos, and one item that is waiting no longer blocks the others. A send that hangs is retried by itself after 2½ minutes; <b>Retry now</b> also restarts it." },
      { type:"fix", icon:"!", title:"Photos are not removed by mistake", text:"If the phone's storage is busy (common after the app was in the background), the photo stays in the queue and is retried — it is removed only when it is really gone." }
    ]
  }),
  E({
    id:"2026-11-17-v36.8", version:"v36.8", date:"2026-11-17",
    title:"Thailand Dental: faster saving, drafts kept, dates kept, reports to Owen san",
    summary:"Fixes for the points raised by the Thailand Dental team. Owen san (manager of the Dental team) now has access to the CRM and receives every weekly and monthly report, and you get a copy of the report you send.",
    items:[
      { type:"fix", icon:"!", title:"Weekly report: Owen san + a copy for you", text:"<b>Send report</b> ▸ the Thailand Dental report now goes to <b>Owen san</b>, cc Ha san, Hoa san and <b>yourself</b> — the report you send is in your own mailbox. Owen san can sign in and see the whole team." },
      { type:"imp", icon:"↑", title:"Saving a task is faster", text:"Click <b>Save</b>: the server no longer copies all customer tasks to OTHERS TASK before answering — this runs in the background a few seconds later." },
      { type:"new", icon:"+", title:"Your text is kept as a draft", text:"What you type or dictate in Plan / Task Result is kept on your device. Form closed before saving? Open the same task again ▸ <b>Restore</b>.", img:"updates/v36.8/draft.jpg" },
      { type:"fix", icon:"!", title:"The date no longer jumps to today", text:"When a task becomes <b>Completed</b> (also when the CRM completes it for you after Person met + Next action), the task keeps its own date instead of today." },
      { type:"imp", icon:"↑", title:"Visits that are not Completed", text:"Only <b>Completed</b> visits are counted in reports and KPI. Saving a visit that already has a result but is still In Progress ⇒ the CRM offers <b>Mark Completed and save</b>. Plan the follow-up as a new task.", img:"updates/v36.8/visit.jpg" },
      { type:"fix", icon:"!", title:"Uploading screenshots (new accounts & SKU)", text:"A failed connection test was remembered for ever on some devices, so every upload said “No answer from the server”. The test now runs again after 10 minutes, per server." }
    ]
  }),
  E({
    id:"2026-11-14-v36.7", version:"v36.7", date:"2026-11-14",
    title:"Surgical Vietnam: Khang covers Manipler in Da Nang",
    summary:"Hospitals in Da Nang belong to Viet Ha for knives and sutures, so Khang could not choose them when planning a visit. Khang is now also in charge of <b>Manipler</b> in the Da Nang area.",
    items:[
      { type:"fix", icon:"!", title:"Plan Manipler visits in Da Nang", text:"Field visits ▸ <b>+ New task</b> ▸ <b>Account</b>: Khang's list now also shows Da Nang accounts, marked <b>Manipler · Da Nang</b>. Choose one ▸ Product group is set to <b>Manipler</b> ▸ save. The account keeps its PIC (Viet Ha); the task is yours.", img:"updates/v36.7/khang_danang.jpg" }
    ]
  }),
  E({
    id:"2026-11-12-v36.6", version:"v36.6", date:"2026-11-12",
    title:"Customer training (T&E): your sessions stay visible, unsaved input is kept",
    summary:"On 12 Nov the Training Hub could not read the training sheet for a few hours, so the Customer training tab looked empty. No session was lost — the tab works again. From now on, if the Training Hub cannot be read for a moment, the tab shows the last list saved on your device and keeps the session you could not save.",
    items:[
      { type:"fix", icon:"!", title:"The list never looks empty because of a server error", text:"Presentations ▸ <b>Customer training (T&E)</b> ▸ if the Training Hub cannot be read, a yellow note explains it and the last list saved on your device is shown. The app tries again after 30 seconds and <b>Retry</b> reloads at once.", img:"updates/v36.6/te_saved.jpg" },
      { type:"imp", icon:"+", title:"Unsaved session kept as a draft", text:"If saving fails, your input stays on this device. Open <b>New session</b> again ▸ <b>Restore</b> ▸ <b>Save to the Training Master</b>.", img:"updates/v36.6/te_draft.jpg" },
      { type:"fix", icon:"i", title:"Dental Vietnam: presentations and KPI", text:"Product presentations with a complete report now show <b>Complete</b> instead of “Counted”: Dental KPI C10-03 / 04 / 05 counts only the sessions in the <b>Customer training (T&E)</b> tab." }
    ]
  }),
  E({
    id:"2026-11-11-v36.5", version:"v36.5", date:"2026-11-11",
    title:"Sign in with your company email + your own password",
    summary:"The first time, sign in with the 6-digit code from your email, then create a password. After that you only need <b>email + password</b> — your browser or the installed app remembers it, so you no longer wait for a code by email.",
    items:[
      { type:"new", icon:"+", title:"Email + password", text:"On the sign-in screen enter your company email and password ▸ <b>Sign in</b>. First time or forgot your password ⇒ <b>Get a code by email</b>. The same password works in Report Hub and Tender Map.", img:"updates/v36.5/signin.jpg" },
      { type:"new", icon:"+", title:"Create the password once", text:"After you enter the code, the CRM asks you to create a password (at least 8 characters). Allow your browser / phone to save it. Already signed in? A small banner offers <b>Create password</b> once.", img:"updates/v36.5/create.jpg" },
      { type:"imp", icon:"↑", title:"Change password, sign out", text:"Click your name (top right) ▸ <b>Change password</b> or <b>Sign out</b> (click twice). Your session renews itself while you keep using the CRM — you sign in again only on a new browser or device.", img:"updates/v36.5/menu.jpg" }
    ]
  }),
  E({
    id:"2026-11-11-v36.4", version:"v36.4", date:"2026-11-11",
    title:"Working Map: work calendar, territory map, KPIs and estimated sales when you sign in",
    summary:"After you sign in the CRM opens the <b>Working Map</b>: the work calendar on top, the map of your field activities below (Vietnam or Thailand), your KPIs and the estimated sales on the right. Click <b>CRM</b> (top left) to go back to the usual screens — nothing else has changed. The first time, a short guide shows each part; the <b>?</b> button shows it again.",
    items:[
      { type:"new", icon:"+", title:"Calendar + map in one screen", text:"Top: the week (or month) calendar with an icon per person and per task type — visit, call, presentation, business trip; green dot = done, hollow dot = planned. Click a day ⇒ the map shows only that day. Open the Working Map again with the button in the top bar (phone: More ▸ Working Map).", img:"updates/v36.4/map_overview.jpg" },
      { type:"new", icon:"+", title:"KPI rings, live", text:"Your KPIs as rings for the current month or quarter (<b>Month · Quarter</b>). Team leaders see each team KPI and can click a ring to see every person; HOD and the Director see a score per team.", img:"updates/v36.4/map_day.jpg" },
      { type:"new", icon:"+", title:"Opportunities and estimated sales", text:"Click an account ▸ <b>Add an opportunity</b>: tender or private purchase, stage, products by group (e.g. DIA-BURS 200 sheets). A detailed item code needs a unit price; with prices the estimated sales are calculated and summed in <b>Estimated sales</b> (USD ⇄ local currency, fixed rate).", img:"updates/v36.4/map_account.jpg" },
      { type:"new", icon:"+", title:"Coverage, search, quick actions", text:"<b>Coverage</b> colours provinces by the share of CRM accounts visited. Search finds CRM accounts, provinces and hospitals not yet in the CRM. Buttons open the usual forms: <b>Add a plan</b>, <b>Propose a trip</b>, <b>Open the CRM profile</b>.", img:"updates/v36.4/map_coverage.jpg" }
    ]
  }),
  E({
    id:"2026-11-11-v36.3", version:"v36.3", date:"2026-11-11",
    title:"Thailand: Task Result in one box with the 4 headings",
    summary:"For the Thailand teams the Task Result is now one box instead of 4. The 4 headings stay in the box and cannot be deleted.",
    items:[
      { type:"imp", icon:"↑", title:"One box, 4 fixed headings", text:"Open a task ▸ <b>Task Result</b>: write after each heading (Actions Taken · Current Situation · Customer Feedback · Opportunities / Next Steps). If a heading is deleted it comes back automatically. A <b>Completed</b> task still needs text under all 4 headings." }
    ]
  }),
  E({
    id:"2026-11-11-v36.2", version:"v36.2", date:"2026-11-11",
    title:"Thailand Dental: co-visits now count as customer visits",
    summary:"Visits with Type action <b>Co-visiting with distributor</b> or <b>Event/Co-visiting with distributor</b> are now counted as customer visits on the Dashboard, in the PIC comparison and in the weekly meeting (Thailand Dental team).",
    items:[
      { type:"fix", icon:"✓", title:"Co-visits counted as visits", text:"<b>Dashboard ▸ Customer visits</b> now counts Visiting, Co-visiting with distributor and Event/Co-visiting with distributor (status Completed). Other teams are unchanged." }
    ]
  }),
  E({
    id:"2026-11-11-v36.1", version:"v36.1", date:"2026-11-11",
    title:"Thailand Dental KPIs updated to the KPI file of 4 Nov 2026",
    summary:"The KPIs of Yong, Man and Sui now follow the KPI file filled by Owen san after the meeting of 4 Nov 2026: new KPIs, new monthly targets and the counting rules agreed in the meeting. <b>KPIs & Targets</b> shows the new names and targets.",
    items:[
      { type:"new", icon:"+", title:"C2-02 — visits to distributor key accounts (Yong)", text:"<b>Customers ▸ Account tracking</b> ▸ click an account ▸ tick <b>Distributor key account</b> ▸ Save. Yong's visits (Visiting, Co-visiting with distributor, Event/Co-visiting with distributor) to the ticked accounts count for C2-02 (target 6 a month, 9 from January). The filter <b>Distributor key accounts</b> lists them." },
      { type:"new", icon:"+", title:"New Type action: Event/Co-visiting with distributor", text:"When you log a field visit with a customer approached at an event together with the distributor rep, choose <b>Event/Co-visiting with distributor</b>. It counts for C4-01 like <b>Co-visiting with distributor</b>. Please re-check your September – October visits before 20 Nov." },
      { type:"imp", icon:"✓", title:"Rules agreed on 4 Nov 2026", text:"C4-03 counts the days with <b>at least 5</b> co-visits. C11-02 counts the sessions logged in <b>PRODUCT PRESENTATION</b> (with actual participants) plus MMH-led events; they also count in C14-00. C16-00 is now <b>participants in T&E events</b> (from the Dental Event Report). C11-03 target 60%, C17-07 targets set by Owen san." }
    ]
  }),
  E({
    id:"2026-11-11-v36.0", version:"v36.0", date:"2026-11-11",
    title:"Save button always visible, type to search in drop-downs, shared visits on a teammate's account",
    summary:"Answers to questions from the Thailand Dental team: the <b>Update to Sheet</b> button no longer disappears when a task is opened from the account's 360° profile, long drop-down lists can be <b>searched by typing</b>, and when you visit an account together, you can pick your <b>teammate's account</b> instead of creating a new one.",
    items:[
      { type:"fix", icon:"!", title:"Update to Sheet button always visible", text:"Open a task from the account's <b>360° profile</b> ▸ the button <b>Update to Sheet</b> (bottom right) is now shown — before, it was hidden in this view so there was no way to save. Your text is saved only when you press this button. Closing the task takes you back to the same account profile.", img:"updates/v36.0/task_save.jpg" },
      { type:"new", icon:"+", title:"Type to search in drop-down lists", text:"Click a drop-down (Type task, Type action, Status, Province…) or just start typing while it is selected ▸ a search box opens: type <b>c</b> ⇒ Sale-Clinics, Co-visiting… ▸ <b>Enter</b> or click to choose, <b>Esc</b> to close. On computers; phones keep their own picker.", img:"updates/v36.0/select_search.jpg" },
      { type:"imp", icon:"+", title:"Shared visits: pick your teammate's account", text:"Thailand teams: the <b>Account</b> list of a new task shows your accounts first, then your teammates' accounts (<i>PIC Yong · shared visit</i>). Visiting together ⇒ each person logs a task on the <b>same</b> account — no need to create a new account, so there are no duplicates. The account PIC (owner) stays the same; only a lead can change it in Edit profile.", img:"updates/v36.0/shared_account.jpg" }
    ]
  }),
  E({
    id:"2026-11-09-v35.9", version:"v35.9", date:"2026-11-09",
    title:"Thailand Dental: Account tracking, Thailand map and event ROI / follow-up",
    summary:"From the CRM improvement survey: a new <b>Account tracking</b> page (one row per account with district, distributor, distributor sales rep, last visit, next step, next visit and stage), a <b>map of Thailand</b> with your accounts by province and region, and <b>budget, revenue, ROI and follow-ups</b> on every event.",
    items:[
      { type:"new", icon:"+", title:"Account tracking", text:"Menu <b>Customers ▸ Account tracking</b>: one row per account of CUSTOMER CODE with <b>District</b>, <b>Distributor</b>, <b>Distributor sales rep</b>, <b>Last visit</b>, <b>Next step</b>, <b>Next visit</b>, <b>Stage</b> and activities in the last 30 / 90 days (from sheet CUSTOMER TASK). Numbers at the top: accounts, active accounts (activity in 90 days), visits and calls this month, new accounts. Filter by PIC, province, district (Bangkok), distributor, stage or status.", img:"updates/v35.9/acct_list.jpg" },
      { type:"new", icon:"+", title:"District, distributor and the distributor's sales rep", text:"Click an account ▸ fill in <b>District</b> (Bangkok khet suggested), <b>Distributor</b> (DDI · Promptdent · VRP · Siamdent) and <b>Distributor sales rep</b> ▸ <b>Save</b> ⇒ written to the new sheet <b>ACCOUNT TRACKING</b> of the Thailand Dental file. The district is pre-filled from the address when possible.", img:"updates/v35.9/acct_edit.jpg" },
      { type:"new", icon:"+", title:"Map of Thailand", text:"Account tracking ▸ <b>Map</b>: provinces shaded by number of accounts, choose a region (Central, North, Northeast, East, West, South) or click a province; pins coloured by distributor. <b>Locate accounts</b> finds the location of each account (OpenStreetMap hospitals and dental clinics by name, then the address, else the province centre — shown as approximate). Wrong place? <b>Move pin</b> and drag it: a pin placed by hand is kept. Tick <b>Hospitals (OpenStreetMap)</b> to see hospitals that are not accounts yet.", img:"updates/v35.9/acct_map.jpg" },
      { type:"new", icon:"+", title:"Event budget, revenue and ROI", text:"Menu <b>Event</b>: each card shows cost, revenue, profit / loss, <b>ROI</b> and cost per attendee (actual numbers once the event is done, else the budget). In the event ▸ <b>Budget &amp; ROI</b>: numbers linked to the budget sheet are grey; <b>Create budget sheet</b> copies the latest <i>Sale out Event Budget</i> sheet for the event and links the numbers. Note and Next follow up are saved to REPORT_EVENT.", img:"updates/v35.9/event_form.jpg" },
      { type:"new", icon:"+", title:"Follow-ups 2 · 4 · 8 weeks after the event", text:"Every done event has follow-up checkpoints 2, 4 and 8 weeks after it. <b>Follow-ups due</b> at the top of the Event page lists what is due ▸ <b>Log</b> ▸ choose the checkpoint, write what was done (calls, visits, quotations, orders) ▸ <b>Log follow-up</b> ⇒ saved to the new column <b>Follow-up log</b> of REPORT_EVENT.", img:"updates/v35.9/event_roi.jpg" }
    ]
  }),
  E({
    id:"2026-11-09-v35.8", version:"v35.8", date:"2026-11-09",
    title:"KPI reports: due on day 05 — you send the e-mail from your own mailbox",
    summary:"The Monthly KPI Report and the Quarterly KPI Report (self-assessment) are due on <b>day 05</b>. The system no longer sends the reports to other people: the CRM prepares the content and the Word file, and <b>you send the e-mail yourself</b> to your Department Head and the General Director, CC Accounting.",
    items:[
      { type:"imp", icon:"@", title:"Compose e-mail", text:"<b>Submit Report ▸ KPI report</b> (or <b>KPIs & Targets ▸ Send KPI report / Quarterly KPI report</b>) ▸ fill in the reasons and actions ▸ <b>Compose e-mail</b>: the content is copied, choose <b>Outlook / Gmail / Mail app</b> ⇒ your mailbox opens with the recipients and subject filled in ⇒ paste (Ctrl+V), attach the Word file, send ⇒ click <b>I have sent it</b>." },
      { type:"imp", icon:"!", title:"Reminders from day 01 to day 05", text:"From day 01 to 05 of each month the CRM reminds you once a day (days left / due today); days 06–10 show an <b>overdue</b> reminder. The first month of each quarter also reminds the quarterly report. <b>I have sent it</b> or <b>Already sent, don't remind me</b> stops the reminders." }
    ]
  }),
  E({
    id:"2026-11-09-v35.7", version:"v35.7", date:"2026-11-09",
    title:"Report submission statistics now include the Thailand Dental CRM",
    summary:"The report statistics (Excel) now read the weekly reports sent from the Thailand Dental CRM, with the Thailand working calendar.",
    items:[
      { type:"imp", icon:"#", title:"Thailand Dental in the report statistics", text:"Top bar ▸ <b>Report stats</b> (Admin / Director / HOD) ▸ <b>Export Excel</b>: weekly reports sent by Yong, Man and Sui from the Thailand Dental CRM are now counted (on time / late / not sent) with the Thailand working calendar. The source list shows <b>CRM Thailand Surgical</b> and <b>CRM Thailand Dental</b> separately." }
    ]
  }),
  E({
    id:"2026-11-09-v35.6", version:"v35.6", date:"2026-11-09",
    title:"Thailand teams: own Business Trip files · Thailand Dental: real CRM file and Event tab",
    summary:"The Thailand Dental CRM now works on the team's real file \"1. Thailand - Dental Action\" (no longer the draft copy) and has its own Event tab, connected to the file \"2. Thailand - Dental Event Report FY67\". The Customer Task form also has the type action Event next to Co-visiting with distributor.",
    items:[
      { type:"new", icon:"+", title:"Event tab for Thailand Dental", text:"Menu <b>Event</b> ▸ all events of sheet <b>REPORT_EVENT</b> of the Dental Event Report file, by month, with upcoming / done and participants. Events also show on the work calendar. <b>Open sheet</b> opens the Dental file.", img:"updates/v35.6/event_list.jpg" },
      { type:"new", icon:"+", title:"Add or edit an event from the CRM", text:"Click <b>+ Add event</b> ▸ date, type of event, product (Jizai and handfile · Bur · Composite), topic, KOL / PIC, place ▸ <b>Save to Google Sheet</b>. Write <b>MMH &lt;name&gt;</b> as KOL / PIC when an MMH member leads the event — KPI C11-02 counts MMH-led events from this column.", img:"updates/v35.6/event_form.jpg" },
      { type:"new", icon:"+", title:"Business trips saved to your team's own Business Trip file", text:"<b>Propose a trip</b> (calendar) ▸ the proposal is written to the <b>Thailand Dental</b> / <b>Thailand Surgical - Business trip Approval and Report</b> file of your team (no longer the Vietnam file) and the approval e-mail goes to Ha-san. Costs are in <b>THB</b> only. Thailand Surgical can propose trips again.", img:"updates/v35.6/trip_form.jpg" },
      { type:"new", icon:"+", title:"Trip card: view, edit and report", text:"Click a trip on the calendar ▸ details from your team's file; before approval you can <b>Edit</b> / <b>Delete</b>; after <b>Approved</b> fill in <b>Key Activities · Key Findings · Follow Up Actions</b> ▸ <b>Save report</b> ⇒ report document in the trip folder, column Business trip Report, e-mail to the Director (Ha san).", img:"updates/v35.6/trip_view.jpg" },
      { type:"imp", icon:"✓", title:"Type action: Event · Co-visiting with distributor", text:"When you log a customer task, the <b>Type action</b> list always has <b>Event</b> and <b>Co-visiting with distributor</b> (KPI C4-01 / C4-03). The dropdown of sheet CUSTOMER TASK has them too." }
    ]
  }),
  E({
    id:"2026-11-06-v35.5", version:"v35.5", date:"2026-11-06",
    title:"HOD & Director: alerts for field-visit photos taken too close together",
    summary:"The CRM now flags field-visit photos of one PIC at two different customers taken less than 15 minutes apart, so HODs and the Director can review those visits. Team leaders and sales PICs do not see these alerts.",
    items:[
      { type:"new", icon:"!", title:"Field-visit photo alerts", text:"When there are new alerts, the <b>Photo alerts</b> panel opens once (top bar button, or <b>Ctrl + K</b> ▸ photo). Each alert reads e.g. \"Phuong uploaded 2 field-visit photos less than 15 minutes apart\" with the times, customers, photos and GPS distance — review how these customers were approached and verify the information. 3 photos in a row = unusual, 5 = highly unusual. Click <b>Mark as reviewed</b> when done.", img:"updates/v35.5/alerts.jpg" },
      { type:"imp", icon:"#", title:"Photos keep the time they were taken", text:"From this version each field-visit photo also records the time it was taken (not only the upload time), so photos uploaded later because of a weak network are not flagged by mistake. Covers Dental, Surgical and Eyeless (teams that take photos)." }
    ]
  }),
  E({
    id:"2026-11-05-v35.4", version:"v35.4", date:"2026-11-05",
    title:"Orders: no more duplicate saves, order data cleaned up",
    summary:"Clicking Save twice (slow network, double tap on the phone) no longer sends the same order twice. Order data on the sheet was checked and fixed: duplicate order numbers, lines without an order date and duplicated product lines.",
    items:[
      { type:"fix", icon:"✓", title:"Save sends the order once", text:"<b>Orders</b> ▸ <b>Lưu</b>: a second click within a few seconds, or saving exactly the same order again within 2 minutes, is ignored with a short note. Nothing to change in how you work." },
      { type:"fix", icon:"#", title:"Order list = approval screen", text:"Orders are counted the same way on your <b>Orders</b> page and on the approver's <b>Approve orders</b> screen, so the number of products and the total are the same for the sales PIC and the HOD." }
    ]
  }),
  E({
    id:"2026-11-05-v35.3", version:"v35.3", date:"2026-11-05",
    title:"Orders: editing and removing product lines now saves correctly",
    summary:"Some orders went back to the old total after you removed product lines and saved, and two different orders could get the same order number and be counted as one. Both are fixed; the CRM now refuses to save when the order changed on the sheet instead of editing the wrong line.",
    items:[
      { type:"fix", icon:"✓", title:"Remove lines, save, the total stays", text:"<b>Orders</b> ▸ open an order ▸ <b>✕</b> on a product line ▸ <b>Lưu</b>. Only the lines you see in the window are changed or removed on sheet 3. SALE ORDER — each line is checked (product type, quantity, unit price) before it is written. If the order changed on the sheet in the meantime (a line added or deleted elsewhere), nothing is saved: the CRM reloads the order and asks you to edit again.", img:"updates/v35.3/edit.jpg" },
      { type:"fix", icon:"#", title:"No more shared order numbers", text:"A new order whose number is already used on the sheet gets the next free number automatically (the toast shows the new number). Before, two orders entered a few minutes apart could both get the same number, so the list showed one big order while <b>Edit</b> showed only 2 lines. Orders are now grouped by number + PIC + month + account + order date, the same way on the list, in <b>Edit</b> and on the approval screen." },
      { type:"imp", icon:"!", title:"Orders without an order date", text:"Opening an older order that has no order date no longer fills in today's date (which moved the order to another month). The date box stays empty with a red note — pick the date on the document, then save." }
    ]
  }),
  E({
    id:"2026-11-04-v35.2", version:"v35.2", date:"2026-11-04",
    title:"Orders: sales PICs can delete their own orders again",
    summary:"Deleting an order from the CRM did not work for sales PICs — the server only allowed managers. Now the PIC of an order can delete it (the whole order, every product line, in one step) as long as it is not approved yet.",
    items:[
      { type:"fix", icon:"✓", title:"Delete order works for the PIC", text:"<b>Orders</b> ▸ open your order ▸ <b>Xoá đơn</b> ▸ confirm in the red bar at the bottom of the window. The whole order (all product lines) is removed from sheet 3. SALE ORDER at once — no more half-deleted orders. The confirmation is shown inside the window, so it also works in the installed app and in the e-mail app browser.", img:"updates/v35.2/delete.jpg" },
      { type:"imp", icon:"#", title:"Approved orders stay protected", text:"An order that is already <b>Approved</b> counts for KPI C5 – C7, so only the approver or a manager can delete it — the PIC sees a short note instead of the button. If the sheet changed meanwhile, the CRM finds the right rows again or asks you to <b>Reload</b> first, so it never deletes the wrong row." }
    ]
  }),
  E({
    id:"2026-11-03-v35.1", version:"v35.1", date:"2026-11-03",
    title:"Dental VN: monthly report for each distributor (Word)",
    summary:"Sales can export the monthly report to send back to their distributor — one Word file per distributor, filled in from the Turnover file, the orders and the customer visits of the month.",
    items:[
      { type:"new", icon:"+", title:"Report for distributors", text:"<b>Send report</b> ▸ <b>Monthly report</b> (or <b>Monthly Plan</b>) ▸ <b>Báo cáo gửi NPP</b>. Pick the month and the distributor — a PIC with two distributors (Phuong: Meci and Việt Thái) makes two files. Every line and table cell can be edited before <b>Create Word file</b>.", img:"updates/v35.1/dialog.jpg" },
      { type:"new", icon:"#", title:"What is filled in automatically", text:"Sales of that distributor from the <b>Turnover</b> file (month and FY to date against target, Dental / MMG, Jizai and Composite), <b>supported orders</b> whose Partner is that distributor (rejected orders left out), and a summary of the month's <b>customer visits</b>: customers reached, customer groups, provinces, focus products, top positive and negative feedback. Part 2 lists next month's trainings, new accounts in progress, the Turnover forecast and planned visits. Tenders and MKT activities are typed in.", img:"updates/v35.1/word.jpg" }
    ]
  }),
  E({
    id:"2026-11-02-v35.0", version:"v35.0", date:"2026-11-02",
    title:"Approve orders: the Approve button is back after a change request",
    summary:"After an approver requested changes on an order and the sales PIC edited or re-sent it, the approval screen kept showing \"Changes requested\" with no buttons. The order now comes back as a normal pending order.",
    items:[
      { type:"fix", icon:"✔", title:"Approve after changes", text:"<b>Orders</b> ▸ <b>Approve orders</b>: once the sales PIC sends the order again (or edits it), it shows as <b>Pending</b> with <b>Approve</b> / <b>Reject</b> / <b>Request changes</b>. The screen always reloads the latest list when you open it, and an order you just returned can still be approved." }
    ]
  }),
  E({
    id:"2026-11-02-v34.9", version:"v34.9", date:"2026-11-02",
    title:"KPI report: greetings by title, send confirmation inside the window",
    summary:"Fixes sending the KPI report officially on some devices (nothing happened after clicking Send). The greeting is filled in by the recipient's title.",
    items:[
      { type:"fix", icon:"✓", title:"Sending no longer does \"nothing\"", text:"Click <b>Send monthly (or quarterly) KPI report</b>: a confirmation bar shows the recipients right below the window ⇒ <b>Confirm & send</b>. After sending, the window shows the time and recipients.", img:"updates/v34.9/confirm.jpg" },
      { type:"imp", icon:"#", title:"Greeting by title", text:"The greeting is filled in by recipient — Vietnam teams: Dear chị Tuyên / chị Hòa / sếp Hà; Thailand teams: <b>Dear Ha san</b>. It can still be edited before sending." }
    ]
  }),
  E({
    id:"2026-11-02-v34.8", version:"v34.8", date:"2026-11-02",
    title:"Thailand Dental CRM file: renamed sheets, fixed customer codes, Product test result link, key-account profiling KPI",
    summary:"Fixes from the review of the <b>Thailand Dental</b> CRM file: sheet names, customer / contact codes, the Co-visiting dropdown, a result link in PRODUCT TEST and an automatic KPI C2-02 from sheet ADP.",
    items:[
      { type:"imp", icon:"#", title:"Sheets CUSTOMER TASK and OTHERS TASK", text:"Sheet <b>CUSTOMER VISITING</b> is now <b>CUSTOMER TASK</b> and <b>ALL TASK</b> is now <b>OTHERS TASK</b>. Data and formulas are kept; the app shows the new names." },
      { type:"fix", icon:"✓", title:"Customer and CBC codes no longer show \"??\"", text:"Codes like <b>N??-OT0157</b> now read correctly (e.g. <b>NCM-UN0157</b> for Chiang Mai · University): the CODE MAP lists were rebuilt and every province / account type in use got a code." },
      { type:"fix", icon:"✓", title:"Type action Co-visiting with distributor is valid", text:"The red \"invalid\" mark on <b>Co-visiting with distributor</b> is gone: every dropdown now reads the whole MASTER LIST column." },
      { type:"new", icon:"#", title:"PRODUCT TEST: Result link", text:"Sheet PRODUCT TEST has a new column <b>Result link</b> next to Note — paste the link to the test result." },
      { type:"new", icon:"#", title:"KPI C2-02 from sheet ADP", text:"Sheet ADP has two new columns: <b>Key account</b> (Yes / No) and <b>Profile completed</b> (date filled automatically when the profile row is complete). KPI <b>C2-02</b> = accounts with a complete profile ÷ customers of the PIC in CUSTOMER CODE, by month." }
    ]
  }),
  E({
    id:"2026-11-02-v34.7", version:"v34.7", date:"2026-11-02",
    title:"Monthly and quarterly KPI reports follow the new KPI procedure MMHSOP_009: official forms, due on day 05",
    summary:"Under the <b>KPI Management Procedure MMHSOP_009</b> (effective 01/10/2026) the Monthly KPI Report (form <b>FM01</b>) and Quarterly KPI Report (form <b>FM02</b>) go to your <b>Department Head and the General Director, CC Accounting</b>, by <b>day 05</b>. The Word file in the official form is attached automatically.",
    items:[
      { type:"new", icon:"#", title:"Monthly KPI report on form FM01", text:"Submit Report ▸ <b>KPI</b> (or KPI & Targets ▸ Monthly KPI report): targets, actuals and % come from the KPI file. Write the <b>reason for each target</b>, next-month actions, highlights, challenges and support needed, then <b>Send</b>. The e-mail follows FM01 and the Word file is attached.", img:"updates/v34.7/kpimonth.jpg" },
      { type:"new", icon:"#", title:"Quarterly KPI report on form FM02", text:"KPI & Targets ▸ <b>Quarterly KPI report</b> (replaces Setting Expectation): quarter KPIs are pre-filled, results capped at 130% except sales KPIs. Fill the 5 competencies (1–5), strengths, areas to improve and EE / AE / PA / NA, then send it or download the Word file for signature.", img:"updates/v34.7/kpiquarter.jpg" },
      { type:"imp", icon:"✓", title:"Due on day 05 · Vietnamese form for Vietnam, English form for Thailand", text:"Monthly report by <b>day 05</b>; quarterly report by <b>day 05 of the first month of the next quarter</b> (was 16:00 on day 02 / 17:00 on day 09). A reminder pops up on day 05 if not sent yet. Vietnam sales teams get the Vietnamese form, the Thailand teams the English form.", img:"updates/v34.7/word.jpg" }
    ]
  }),
  E({
    id:"2026-11-02-v34.6", version:"v34.6", date:"2026-11-02",
    title:"JIZAI blisters and Composite tubes on the Orders page · back-filling last month's orders",
    summary:"The Orders page now counts JIZAI blisters and Composite tubes. Orders you forgot to enter for a previous month can be added: care activities logged after the order date now count.",
    items:[
      { type:"new", icon:"#", title:"JIZAI blisters · Composite tubes", text:"Orders ▸ two new figures: <b>JIZAI · blisters</b> and <b>Composite · tubes</b> for the selected month (or year to date), with how many are approved. Rejected orders are not counted.", img:"updates/v34.6/order_stats.jpg" },
      { type:"fix", icon:"✓", title:"Adding a missed order for last month", text:"There is no monthly lock on orders. A new order needs a care activity (Visiting, Telephone, Message…) from 30 days before the order date — now <b>up to today</b>, so an October order entered in November is no longer blocked. No care yet? Click <b>＋ Add care history</b> inside the order form." }
    ]
  }),
  E({
    id:"2026-11-02-v34.5", version:"v34.5", date:"2026-11-02",
    title:"Mentions button: see @mentions and tasks from the MKT Events app right in CRM",
    summary:"The <b>MKT Events</b> app now has discussions, meeting notes and task assignment. When someone <b>@mentions you</b>, assigns you a task or sends you something to review there, CRM shows it on the new <b>Mentions</b> button (red number) — one click opens the right place.",
    items:[
      { type:"new", icon:"@", title:"Mentions button on the top bar", text:"Click <b>Nhắc tôi / Mentions</b> (the @ icon at the top; on phones the @ icon next to Guide) to see when you were @mentioned in a discussion or <b>meeting note</b>, assigned a task, or have work to review / work returned in MKT Events. Click a line to open it in MKT Events; it is marked as read.", img:"updates/v34.5/mentions.jpg" }
    ]
  }),
  E({
    id:"2026-11-02-v34.4", version:"v34.4", date:"2026-11-02",
    title:"Install MMH CRM like an app",
    summary:"MMH CRM can now be installed on your phone and computer: open it from its own icon, full screen, no link to type. It updates itself.",
    items:[
      { type:"new", icon:"⤓", title:"Install on your computer", text:"Click <b>Install app</b> on the top bar (Chrome or Edge) ▸ <b>Install</b>. MMH CRM opens in its own window and appears in the Start menu / Launchpad.", img:"updates/v34.4/install.jpg" },
      { type:"new", icon:"⤓", title:"Install on your phone", text:"Android: <b>More ▸ Tools ▸ Install app</b> ▸ <b>Install</b>. iPhone: open the CRM in <b>Safari</b> ▸ <b>Share</b> ▸ <b>Add to Home Screen</b> ▸ <b>Add</b>, then sign in once more inside the app. The step-by-step guide opens from the same button.", img:"updates/v34.4/install_phone.jpg" }
    ]
  }),
  E({
    id:"2026-10-31-v34.3", version:"v34.3", date:"2026-10-31",
    title:"Task Result in 4 boxes · care history in the order form · finish date · quantity first",
    summary:"Task Result has 4 fixed boxes. A missing care history can be added right inside the order form. Completing a task no longer jumps the date to today — you choose. New contacts are saved to Key stakeholders automatically.",
    items:[
      { type:"imp", icon:"✎", title:"Task Result = 4 boxes", text:"Field visit form ▸ <b>Task Result</b> now shows 4 boxes: Actions Taken · Current Situation · Customer Feedback · Opportunities / Next Steps, each with a <b>Voice</b> button. A <b>Completed</b> task needs all 4 boxes filled before it can be saved.", img:"updates/v34.3/result4.jpg" },
      { type:"new", icon:"☎", title:"Orderer saved as Key stakeholder", text:"Order form ▸ <b>Contact</b>: pick an existing contact or type a new name (add job title and phone). When you save the order, a new contact is added to the account's Key stakeholders (sheet 2. CBC).", img:"updates/v34.3/orderer.jpg" },
      { type:"new", icon:"+", title:"Add care history inside the order form", text:"Order form ▸ customer without care history ▸ <b>Add care history</b> ▸ pick the date, care type (Telephone, Message, Visiting…) and person met ▸ <b>Save care activity</b>. A Completed row is added to Customer meeting at once and you continue the order — no new task form.", img:"updates/v34.3/care.jpg" },
      { type:"imp", icon:"◷", title:"Choose when a task ended", text:"Setting a task to <b>Completed</b> no longer moves its date to today. Pick <b>The selected date</b> (default), <b>Today</b> or <b>Another date</b> in the past; the finish date is saved as you chose.", img:"updates/v34.3/finish.jpg" },
      { type:"imp", icon:"#", title:"Quantity before unit price", text:"Order form ▸ product line: enter <b>SL</b> (quantity) first, then <b>Unit price</b>. Prices and amounts show thousand separators while you type (200.000 instead of 200000).", img:"updates/v34.3/qty_price.jpg" },
      { type:"fix", icon:"✓", title:"First contact of a new account is kept", text:"Adding a new account whose name already exists and choosing <b>Use this account</b> used to drop the contact you typed. The contact is now saved to that account's Key stakeholders." }
    ]
  }),
  E({
    id:"2026-10-31-v34.2", version:"v34.2", date:"2026-10-31",
    title:"Send several orders for approval at once",
    summary:"Sales no longer have to send orders for approval one by one: tick several orders (or select all) and send them in one go.",
    items:[
      { type:"new", icon:"✉", title:"Send several orders at once", text:"Orders ▸ <b>Send several for approval</b> (top of the page or in the yellow notice) ▸ tick the orders or <b>Select all</b> ▸ <b>Send for approval</b>. The approver gets one e-mail listing every selected order with its documents. Orders not sent yet or returned for changes are ticked for you; orders missing documents cannot be ticked until they are fixed.", img:"updates/v34.2/bulk_send.jpg" }
    ] }),
  E({
    id:"2026-10-30-v34.1", version:"v34.1", date:"2026-10-30",
    title:"Thailand Dental team joins the CRM · customer training (T&E) for both Thailand teams",
    summary:"Yong, Man and Sui now work in the CRM like the Thailand Surgical team: same screens, English interface, their own data file. Both Thailand teams can log customer training sessions (T&E), and the Dental KPIs FY68 are linked to the KPI file.",
    items:[
      { type:"new", icon:"🇹🇭", title:"Thailand Dental CRM", text:"Sign in with your company e-mail (Yong · Man · Sui) ▸ the app opens <b>Thailand Dental CRM</b>. Customers, contacts, visits, monthly reports and ADP come from the file <b>1. Thailand - Dental Action FY68</b>, now in the same layout as Thailand Surgical (sheet names without numbers: CUSTOMER CODE, CUSTOMER VISITING, TARGET & KPI…). The whole app is in English. Weekly / monthly reports go To Owen san, Cc Ha + Hoa." },
      { type:"new", icon:"🎓", title:"Customer training (T&E) for both Thailand teams", text:"<b>Presentations · Customer training</b> ▸ tab <b>Customer training (T&E)</b> ▸ <b>New session</b>: date, topic, product, attendees from your customer list and the 5-line review. Saved to the Training Master like Dental Vietnam.", img:"updates/v34.1/te.jpg" },
      { type:"imp", icon:"⇄", title:"Dao switches between the two teams", text:"Side menu ▸ <b>Current group</b> ▸ <b>Thailand Surgical</b> or <b>Thailand Dental</b>. Dao sees and updates the work of the whole team in both files.", img:"updates/v34.1/team.jpg" },
      { type:"new", icon:"%", title:"Dental KPIs FY68 linked", text:"<b>KPIs & Targets</b> shows the KPIs of Yong, Man and Sui with targets from the KPI file. Visits with Type action <b>Co-visiting with distributor</b> count for C4-01 (Yong) and C4-03 (Man: days with 5 or more co-visits). New key accounts (DSO, dental university, hospital) approved in <b>New account & SKU</b> count for C2-01." }
    ]
  }),
  E({
    id:"2026-10-29-v34.0", version:"v34.0", date:"2026-10-29",
    title:"Composite / JIZAI quantity KPI counts approved orders only",
    summary:"The quantity KPIs \"Composite qty supported\" and \"JIZAI qty supported\" now follow the same rule as \"Supported sales\": only orders that are Approved are counted.",
    items:[
      { type:"imp", icon:"✓", title:"Only approved orders count", text:"An order line adds its Composite / JIZAI quantity to your KPI once the order is <b>Approved</b>. Pending, returned or rejected orders are not counted. Orders before 10/2026 without an order type count as before. The month is still the order month." }
    ]
  }),
  E({
    id:"2026-10-29-v33.9", version:"v33.9", date:"2026-10-29",
    title:"Monthly Word report: edit everything before you download",
    summary:"The monthly sales report now opens as an editable draft. Change any text or table cell, add or delete lines, tables and sections, then create the Word file. Available to every Dental and Surgical PIC.",
    items:[
      { type:"imp", icon:"✎", title:"Edit the draft", text:"<b>Send report</b> ▸ <b>Monthly report</b> ▸ <b>Word report</b> (or <b>Monthly Plan</b> ▸ <b>Word report</b>). The figures from CRM and the Turnover file appear as a draft: type over any text or table cell, <b>+ Add</b> a line, paragraph, table or section, <b>×</b> to delete (a heading deletes its whole section), ↑ ↓ to reorder, <b>Undo</b> if needed. Then click <b>Create Word file</b>.", img:"updates/v33.9/edit.jpg" },
      { type:"new", icon:"↻", title:"Draft is kept", text:"Your edits are saved on this device for each month and PIC, so you can come back later. <b>Refresh data</b> rebuilds the draft from the latest CRM figures (Undo brings your edits back).", img:"" }
    ]
  }),
  E({
    id:"2026-10-29-v33.8", version:"v33.8", date:"2026-10-29",
    title:"Monthly sales report in Word, filled from CRM (Dental · Surgical)",
    summary:"The formal \"MMH Sales Activity Report\" (this month's results + next month's plan) is now built from CRM and the Turnover file. Add a few notes and download the Word file.",
    items:[
      { type:"new", icon:"W", title:"Word report button", text:"<b>Send report</b> ▸ <b>Monthly report</b> ▸ <b>Word report</b> (also on <b>Monthly Plan</b>). Pick the month and the PIC (managers: whole team), write the few items CRM has no field for — market factors, defective products, expected sales, tender plan — then click <b>Create Word file</b>. Notes are kept as a draft on this device.", img:"updates/v33.8/word.jpg" },
      { type:"new", icon:"#", title:"Figures filled in for you", text:"Distributor turnover vs budget (month + FY to date), Jizai / Composite, orders by product group, new accounts, tender orders, hospital / university / clinic sales, customer feedback from visits and presentations, next month's scheduled visits, trainings, open new-account cases, tenders and event enrolment tasks.", img:"updates/v33.8/doc.jpg" }
    ]
  }),
  E({
    id:"2026-10-28-v33.7", version:"v33.7", date:"2026-10-28",
    title:"Request changes on many orders at once · sales see the note on each order",
    summary:"Approvers write a change request on each order, then send them all with one click. Each sales PIC gets one e-mail listing every order with its note, and CRM shows the orders to fix as soon as they sign in.",
    items:[
      { type:"imp", icon:"✎", title:"Collect notes, send once", text:"<b>Approve orders</b> ▸ <b>Request changes</b> ▸ write the note ▸ <b>Save note</b>: the order is marked <b>Request not sent</b> and the next order opens. In <b>List</b> you can tick several orders and give them one note. When done, click <b>Send change requests</b> in the yellow bar — one e-mail per sales PIC with the note under each order.", img:"updates/v33.7/drafts.jpg" },
      { type:"new", icon:"!", title:"Sales: orders to fix", text:"After signing in, sales PICs with new change requests see <b>Orders to fix</b>: the approver's note on each order, <b>Edit order</b> and <b>Send for approval again</b>. It also opens from <b>Orders</b> ▸ <b>View notes</b> and from the link in the e-mail.", img:"updates/v33.7/sales.jpg" }
    ]
  }),
  E({
    id:"2026-10-28-v33.6", version:"v33.6", date:"2026-10-28",
    title:"Split orders joined again · visit date changes stick · training attendees from your customer list",
    summary:"Orders that were split into several cards after adding documents are one order again. A changed visit date no longer jumps back. Customer training (T&E) attendees are picked from the PIC's own customer list.",
    items:[
      { type:"fix", icon:"🧾", title:"Split orders joined again", text:"After documents were added to one line, the other lines of the same order showed as separate orders without type or documents. Lines of the same account, order date and PIC now share one Order No., order type and documents automatically. Open <b>Orders</b>: each order shows as one card again." },
      { type:"fix", icon:"📅", title:"Changed visit date stays", text:"Open a field visit ▸ change <b>Date</b> ▸ <b>Save</b>: the visit moves to the new day and stays there, even while the change is still being sent or when the sheet's row numbers have changed." },
      { type:"imp", icon:"🎓", title:"Training attendees from your customer list", text:"<b>Presentations ▸ Customer training (T&E)</b> ▸ <b>Customers attending</b>: type a name and pick from the PIC's own contacts and accounts only. Sessions are saved to the Training Master and count for the training KPI.", img:"updates/v33.6/te_aud.jpg" }
    ]
  }),
  E({
    id:"2026-10-28-v33.5", version:"v33.5", date:"2026-10-28",
    title:"Approve orders: flip through orders with their documents · approve several at once · e-mail link opens the order",
    summary:"Approvers get a new <b>Approve orders</b> screen: check one order at a time with its documents, or tick several orders and approve them together. Every button now answers at once. The link in the approval e-mail opens that order directly — no sign-in code needed on the phone.",
    items:[
      { type:"new", icon:"📄", title:"One order at a time", text:"<b>Orders</b> ▸ <b>Approve orders</b> ▸ <b>One by one</b>: order details, product lines and the documents side by side. Flip with ‹ › (arrow keys, or swipe on a phone). <b>Approve</b> ⇒ the next order opens; <b>Request changes</b> / <b>Reject</b> ⇒ type the reason in the box below.", img:"updates/v33.5/one.jpg" },
      { type:"new", icon:"☑", title:"Approve several orders at once", text:"<b>Approve orders</b> ▸ <b>List</b>: tick the orders (or the top box for every ready order) ▸ <b>Approve n orders</b>. Click a row to see its details and documents. Filter by sales PIC at the top.", img:"updates/v33.5/list.jpg" },
      { type:"fix", icon:"✔", title:"Approve buttons always respond", text:"Before, Approve sometimes seemed to do nothing (a greyed button for an incomplete order, or a reason box that phone e-mail apps do not show). Now the button shows <b>Sending…</b>, then the result on the order; an incomplete order tells you what is missing and opens <b>Request changes</b>.", img:"updates/v33.5/mobile.jpg" },
      { type:"fix", icon:"✉", title:"E-mail link opens the order", text:"Click the link in the <b>order approval request</b> e-mail: CRM opens that order in the approval screen. On a phone e-mail app you are signed in by the link (only the approver's copy has it, valid 7 days); if it has expired, sign in with your e-mail code and the order still opens.", img:"" }
    ]
  }),
  E({
    id:"2026-10-28-v33.4", version:"v33.4", date:"2026-10-28",
    title:"Orders with several products: the whole order counts · edit the whole order",
    summary:"An order with several product lines is now sent for approval, approved and counted for KPI C5 as <b>one order with every line</b> (before, only the first line was counted). <b>Edit order</b> opens all lines, so you can add or remove products.",
    items:[
      { type:"fix", icon:"🧾", title:"Whole order sent and counted", text:"Orders saved without an Order No. were split into one order per line, so <b>Send for approval</b>, approval and KPI C5 took only the first product. Now every line of the order is included and each order gets one Order No. automatically. Open <b>Orders</b> and send the order again if it showed only one product." },
      { type:"imp", icon:"✏️", title:"Edit the whole order", text:"<b>Orders</b> ▸ click an order ▸ <b>Edit order</b>: every product line is shown. Change a line, <b>＋ Add product</b> or remove a line (✕), then <b>Save</b>. Editing an approved order sends the whole order back to Pending.", img:"updates/v33.4/order_edit.jpg" }
    ]
  }),
  E({
    id:"2026-10-23-v33.3", version:"v33.3", date:"2026-10-23",
    title:"Report statistics (on time / late) · e-mail the quarterly self-evaluation",
    summary:"Every weekly report, monthly KPI report and quarterly self-evaluation e-mail is logged and compared with its deadline using the <b>MMH Vietnam / Thailand work calendar</b>. Admin, Director and HOD can export the statistics per PIC to Excel.",
    items:[
      { type:"new", icon:"▥", title:"Report statistics (Excel)", text:"Top bar ▸ <b>Report stats</b> ▸ choose the months ▸ <b>Export Excel</b>. The latest e-mail per PIC and period counts: weekly report before 24:00 on the last working day of the week (working Saturdays and holidays included), monthly KPI before 16:00 on day 02, quarterly self-evaluation before 17:00 on day 09 of the next quarter.", img:"updates/v33.3/v333stat.jpg" },
      { type:"new", icon:"✉", title:"E-mail the quarterly self-evaluation", text:"KPI ▸ <b>Setting Expectation</b> ▸ fill in ▸ <b>Send e-mail</b> ⇒ the Word file is attached and recipients are pre-filled from your manager ▸ <b>Send</b> (or <b>Test to me</b>). Only e-mails sent this way count as submitted." }
    ]
  }),
  E({
    id:"2026-10-22-v33.2", version:"v33.2", date:"2026-10-22",
    title:"New order e-mail goes to the HOD",
    summary:"When a sales person saves a new order, the notification e-mail now goes to the HOD (Head of Sales & Marketing) instead of the Director.",
    items:[
      { type:"fix", icon:"📧", title:"New order notification", text:"Open <b>Orders</b> ▸ <b>New order</b> and save: CRM e-mails the <b>HOD</b> (Head of Sales & Marketing) — the person who approves orders — instead of the Director. The note under the form shows who receives it.", img:"updates/v33.2/order_mail.jpg" }
    ] }),
  E({
    id:"2026-10-17-v33.1", version:"v33.1", date:"2026-10-17",
    title:"To do: weekly reports not sent",
    summary:"The To do box on the Dashboard now also shows who has not sent last week's weekly report.",
    items:[
      { type:"new", icon:"📧", title:"Last week's weekly report", text:"Open <b>Dashboard</b>: the <b>To do</b> box shows the PICs who have not sent last week's report yet (for a PIC: your own report). Click it to open <b>Submit Report</b>. Checking starts with the week of 19–25 Oct.", img:"updates/v33.1/dash_todo.jpg" }
    ] }),
  E({
    id:"2026-10-17-v33.0", version:"v33.0", date:"2026-10-17",
    title:"To-do box and PIC ranking on the Dashboard · simpler navigation",
    summary:"The Dashboard shows what is waiting for you, compares PICs and has more charts. Field visits, the phone bottom bar, the visit form and report sending are simpler. \"CRM order\" is now just \"Order\", and Monthly Tasks is now Monthly Plan.",
    items:[
      { type:"new", icon:"✅", title:"Dashboard ▸ To do", text:"Open <b>Dashboard</b>: the <b>To do</b> box lists orders to approve or fix, new-account cases, presentations without a full report and past visits without a result. Click a line to open that page.", img:"updates/v33.0/dash_todo.jpg" },
      { type:"new", icon:"🏆", title:"Comparison by PIC", text:"Managers: <b>Dashboard ▸ Sales</b> ranks every PIC by distributor sales % (month and to date), with visits, orders, order value and new accounts side by side.", img:"updates/v33.0/pic_rank.jpg" },
      { type:"new", icon:"📊", title:"Orders by status and by type", text:"<b>Dashboard ▸ Sales</b> also shows how many orders are approved, waiting, need changes or were rejected, and how many orders there are of each order type.", img:"updates/v33.0/order_mix.jpg" },
      { type:"new", icon:"🤝", title:"Activities and customer feedback", text:"<b>Dashboard ▸ Customers</b> adds completed activities by type (visit, call, message…) and customer feedback. Managers also get a coverage table by PIC.", img:"updates/v33.0/cust_act.jpg" },
      { type:"imp", icon:"📍", title:"Field visits: one name, List · Calendar", text:"The visit list is called <b>Field visits</b> everywhere. On a computer the extra tab row is gone: open it from the menu and switch <b>List · Calendar</b> at the top right.", img:"updates/v33.0/visit_head.jpg" },
      { type:"imp", icon:"⚡", title:"Visit form fills itself", text:"<b>＋ ▸ Field visit</b>: after you pick the account, task type, sales process and product group are filled from your last visit to that account. Just check and save.", img:"updates/v33.0/visit_form_m.jpg" },
      { type:"imp", icon:"📱", title:"Phone: Orders in the bottom bar", text:"Bottom bar: <b>Calendar · Accounts · Today · Orders · More</b> (New accounts moved to More). In Weekly meeting the ＋ button no longer covers <b>Save minutes</b>. The team is switched only in the side menu or <b>More ▸ Team</b>.", img:"updates/v33.0/mobile_bar.jpg" },
      { type:"imp", icon:"✏️", title:"Clearer names and messages", text:"\"CRM order value\" is now <b>Order value</b>; <b>Monthly Tasks</b> is now <b>Monthly Plan</b> (same function). All reports are sent from <b>Submit Report</b> — the KPI and Monthly Plan pages link there. Reminder pop-ups show once a day; technical error texts are replaced by plain messages." }
    ] }),
  E({
    id:"2026-10-17-v32.9", version:"v32.9", date:"2026-10-17",
    title:"Dashboard with charts in 2 tabs · one Orders page with order details",
    summary:"The Dashboard now has two tabs, Sales and Customers, with monthly charts. Orders is one page: figures on top, the list below, and a click on an order opens its details. Customer-visit KPIs on the KPI sheet are fixed.",
    items:[
      { type:"imp", icon:"📊", title:"Dashboard ▸ Sales", text:"Dashboard ▸ <b>Sales</b>: distributor sales by month (bars, line = target), CRM order value by month, each sales KPI against its own target (this month and to date), product groups and top customers. Hover a bar for the numbers.", img:"updates/v32.9/dash_sales.jpg" },
      { type:"imp", icon:"👥", title:"Dashboard ▸ Customers", text:"Dashboard ▸ <b>Customers</b>: visits by month, customers by type (cared for / total), coverage by PIC and the accounts to revisit.", img:"updates/v32.9/dash_cust.jpg" },
      { type:"imp", icon:"🧾", title:"One Orders page", text:"Menu ▸ Sales Result ▸ <b>Orders</b> (Order Entry and Orders are merged): figures and product groups on top, orders by month below with the number of <b>products</b> and the order date (the day strip is gone).", img:"updates/v32.9/orders.jpg" },
      { type:"new", icon:"🔎", title:"Order details", text:"Click an order ⇒ a details screen: account, distributor, order type, approval status and note, every product with quantity and price, documents. <b>Edit order</b> opens the form.", img:"updates/v32.9/order_detail.jpg" },
      { type:"fix", icon:"✓", title:"Visit KPIs on the KPI sheet", text:"The customer-visit KPI cells (C3) on sheet 9. TARGET &amp; KPI showed #ERROR! after the \"Completed only\" rule was added. They are repaired automatically the next time the CRM is opened.", img:"" }
    ]
  }),
  E({
    id:"2026-10-17-v32.8", version:"v32.8", date:"2026-10-17",
    title:"Order documents: paste a screenshot",
    summary:"No need to save a file first: take a screenshot of the invoice / delivery note and paste it straight into the order.",
    items:[
      { type:"new", icon:"⧉", title:"Paste screenshots (computer)", text:"New / edit order ▸ Documents ▸ take a screenshot (Win+Shift+S or ⌘+Ctrl+Shift+4) and press <b>Ctrl+V</b> — the image uploads at once. Long document? Capture it part by part and paste each one: every paste adds another image (2, 3, 4… per order). You can also drop files into the box.", img:"updates/v32.8/paste.jpg" },
      { type:"new", icon:"📱", title:"Paste image (phone)", text:"On a phone tap <b>Paste image</b> after taking or copying a screenshot (allow Paste when asked), or <b>Choose file</b> ▸ the screenshot in your photos. New accounts &amp; SKUs also has a <b>Paste screenshot</b> button.", img:"updates/v32.8/paste_phone.jpg" }
    ]
  }),
  E({
    id:"2026-10-17-v32.7", version:"v32.7", date:"2026-10-17",
    title:"Distributor sales load again in the weekly meeting",
    summary:"Some computers showed \"Cannot read the Turnover file\" (e.g. Chrome signed in to another Gmail account). The CRM now reads the Turnover file through the Training Hub automatically.",
    items:[
      { type:"fix", icon:"↻", title:"Turnover file always readable", text:"Weekly meeting ▸ 1. Overview ▸ Distributor sales: if reading the Turnover file directly fails, the CRM reads it through the Training Hub with your company login — the figures appear as usual, nothing to do.", img:"updates/v32.7/turnover.jpg" }
    ]
  }),
  E({
    id:"2026-10-17-v32.6", version:"v32.6", date:"2026-10-17",
    title:"Other tasks: Training & Research, Thailand list, short descriptions · separate meeting notes",
    summary:"A 4th fixed key task, Training & Research, is added for Dental, Surgical and Eyeless. Thailand now uses the same list in English plus Others. Each key task shows a short description. The weekly meeting has separate notes for each part.",
    items:[
      { type:"new", icon:"☰", title:"Training & Research + descriptions", text:"Other tasks ▸ <b>+ Key Task</b> ⇒ 4 key tasks of the month, each with a short description: Reports &amp; plans · Fanpage &amp; consulting · Event enrolment · <b>Training &amp; Research</b> (products, competitors, market information). The sub-task form shows an example.", img:"updates/v32.6/other.jpg" },
      { type:"imp", icon:"🌏", title:"Thailand: fixed key tasks in English", text:"Thailand team ▸ Other tasks ▸ pick Reports &amp; Plans · Fanpage &amp; Consulting · Event Enrolment · Training &amp; Research · <b>Others</b> of the month. Other key task names can no longer be typed.", img:"updates/v32.6/other_th.jpg" },
      { type:"imp", icon:"📝", title:"Separate meeting notes", text:"Weekly meeting ▸ parts 3 and 4 ▸ each tab (Activity log, Daily tasks, Presentations, Business trips, ADP, New accounts &amp; SKUs, Orders) has its own notes on the right; a dot marks tabs with notes. The weekly email and PDF show each note under its part.", img:"updates/v32.6/meet_notes.jpg" }
    ]
  }),
  E({
    id:"2026-10-16-v32.5", version:"v32.5", date:"2026-10-16",
    title:"Other tasks: 3 fixed monthly key tasks · weekly meeting in 4 parts",
    summary:"Sales now log other tasks under 3 fixed key tasks of the month. The weekly meeting follows the new 4-part frame with automatic figures — the tender part is gone and ADP is added.",
    items:[
      { type:"imp", icon:"☰", title:"3 fixed key tasks per month", text:"Other tasks ▸ <b>+ Key Task</b> (or a day in the calendar) ⇒ pick <b>Reports &amp; plans</b>, <b>Fanpage &amp; consulting</b> or <b>Event enrolment</b> of that month only, then write the sub-task. Sales can no longer type their own key task names (managers keep the old way).", img:"updates/v32.5/other.jpg" },
      { type:"imp", icon:"🗂", title:"Weekly meeting: 4 parts", text:"Weekly meeting ▸ 1. Overview (distributor sales + the PIC's KPIs this month) · 2. Customers · 3. Activities &amp; Plans · 4. Sales Result. Figures are read automatically; meeting notes on the right. The tender part is removed.", img:"updates/v32.5/meet.jpg" },
      { type:"new", icon:"⭐", title:"ADP in the meeting", text:"Part 3 ▸ tab <b>ADP</b> shows each key account: group, actual / target, objective, key action and latest status. The weekly email and PDF follow the same 4 parts.", img:"updates/v32.5/meet_adp.jpg" }
    ]
  }),
  E({
    id:"2026-10-16-v32.4", version:"v32.4", date:"2026-10-16",
    title:"New account with the same name as an existing one",
    summary:"Clinics often share a name. Creating a new account with a name that already exists is no longer blocked — you choose to use the existing account or create a new one.",
    items:[
      { type:"fix", icon:"＋", title:"Same name, new account", text:"New account ▸ the name already exists ⇒ the form lists the accounts with that name (code · type · province · PIC). Click <b>Use this account</b>, or <b>Create new account</b> — the new account gets its own code from area + province + type.", img:"updates/v32.4/account.jpg" }
    ]
  }),
  E({
    id:"2026-10-16-v32.3", version:"v32.3", date:"2026-10-16",
    title:"Simpler menu, Dashboard and KPI page · account details with ADP on the right",
    summary:"The menu now has 5 groups. The Dashboard shows only sales (this month vs. cumulative) and customers, and the KPI page shows plain KPI tables per PIC. Order cards show fewer notes, and each account shows its ADP targets and status on the right.",
    items:[
      { type:"imp", icon:"☰", title:"Menu in 5 groups", text:"Overview (Dashboard · KPIs & Targets) · Customers (Customer List · Key Stakeholders) · Activities & Plans (Activity Log · Daily Tasks · Order Entry · Presentations · Monthly Tasks · ADP) · Sales Result (New Accounts & SKUs · Orders) · Tools & Reports (Weekly Meetings · Field Photos · Submit Report).", img:"updates/v32.3/menu.jpg" },
      { type:"imp", icon:"📊", title:"Dashboard: sales + customers", text:"Totals on top: customers, contacts, visits, orders, order value. <b>Sales</b>: this month on the left, cumulative on the right — pick a month (managers also a PIC). <b>Customers</b>: new accounts, coverage, accounts without care for 30+ days, top customers and who to visit next.", img:"updates/v32.3/dash.jpg" },
      { type:"imp", icon:"🎯", title:"KPI per PIC", text:"KPIs & Targets ▸ one table per PIC: weight, target, actual, % and the overall score, by month, quarter or FY to date. The long explanations are gone.", img:"updates/v32.3/kpi.jpg" },
      { type:"imp", icon:"🧾", title:"Orders: fewer notes", text:"Order Entry ▸ approval notes become short labels (hover to read the full note) and the repeated order-type label is hidden. \"Ask for changes\" is now called <b>Request changes</b>. Sales Result ▸ Orders shows the totals and a month table.", img:"updates/v32.3/orders.jpg" },
      { type:"imp", icon:"⭐", title:"Account details: ADP on the right", text:"Click an account ⇒ the right column shows <b>ADP targets & status</b> first (group A–D, target / actual, objective, key action, latest quarterly status), then overview, contacts and account info.", img:"updates/v32.3/account.jpg" }
    ]
  }),
  E({
    id:"2026-10-16-v32.2", version:"v32.2", date:"2026-10-16",
    title:"Orders: new layout and customer-care check · visit KPI fixed · product presentations",
    summary:"The Orders page is simpler: key numbers on top and a month ▸ order ▸ product list like the Report Hub timeline. A new order needs a recent customer-care activity and e-mails the Director. Visit counts now match the KPI sheet, and presentation reports are easier to complete.",
    items:[
      { type:"imp", icon:"🧾", title:"New Orders page", text:"Orders ▸ the order KPI block is gone. On top: number of orders, unique customers, amount this month and FY to date, and value by product group. Below, a list by month ▸ order (click the arrow to see product lines); the dot colour shows approval and the day strip marks the order day.", img:"updates/v32.2/orders.jpg" },
      { type:"new", icon:"🤝", title:"Care history before a new order", text:"New order ▸ pick the account ⇒ the form shows the latest care activity. With no <b>Completed</b> Visiting / Telephone / Message… in the 30 days before the order date, the order cannot be saved — click <b>Log a care activity</b> first. Each new order e-mails the Director.", img:"updates/v32.2/care.jpg" },
      { type:"fix", icon:"📍", title:"Visit count = KPI sheet", text:"Dashboard ▸ Customer visits now counts only <b>Completed</b> Visiting rows with a photo — the same rule as the KPI sheet (before, every Visiting row was counted). A visit can be set to Completed only when the result, customer feedback and next action (follow-up) are filled in.", img:"updates/v32.2/visits.jpg" },
      { type:"imp", icon:"🎤", title:"Product presentations", text:"Presentations ▸ cleaner cards with the 5 report sections, tiles for sessions counted for KPI, and a reminder for past sessions with an incomplete report. Click <b>Complete the report</b> to fill it in.", img:"updates/v32.2/pres.jpg" },
      { type:"imp", icon:"✍", title:"5 report sections", text:"Open a presentation ⇒ the Event review is now 5 separate boxes (attendees, activity summary, customer feedback, sales, next actions) with a detail meter; a box that is too short shows <b>Add more detail</b>. Only complete reports count for KPI.", img:"updates/v32.2/presform.jpg" }
    ]
  }),
  E({
    id:"2026-10-15-v32.1", version:"v32.1", date:"2026-10-15",
    title:"Orders: ask for changes, and order notices",
    summary:"Approvers can now send an incomplete order back with <b>Ask for changes</b> instead of facing a greyed-out Approve button. A red number next to <b>Orders</b> and a notice at the top of the page show what needs attention.",
    items:[
      { type:"new", icon:"↩", title:"Ask for changes", text:"Orders ▸ a pending order missing its type or documents ▸ the approver clicks <b>Ask for changes</b> and writes what is missing ⇒ the sales PIC gets an e-mail, the card shows \"Changes needed\"; after fixing it the PIC clicks <b>Send again</b>.", img:"updates/v32.1/approve.jpg" },
      { type:"new", icon:"🔔", title:"Order notices", text:"A red number next to <b>Orders</b> in the menu and a notice at the top of the Orders page: orders waiting for your approval, returned orders, orders missing documents or not sent yet. Approvers also get a short reminder after signing in.", img:"updates/v32.1/notice.jpg" }
    ]
  }),
  E({
    id:"2026-10-15-v32.0", version:"v32.0", date:"2026-10-15",
    title:"Orders: send for approval and approve right on the order card",
    summary:"Pending orders now have a <b>Send for approval</b> button for the sales PIC and <b>Approve</b> / <b>Reject</b> buttons for the approver. The e-mails are plain, formal letters with the documents shown in the message.",
    items:[
      { type:"new", icon:"✉", title:"Send for approval", text:"Orders ▸ an order marked <b>Pending</b> ▸ click <b>Send for approval</b> ⇒ the approver (Tuyen) gets an e-mail with the order details and the document images in the message. The card then shows when it was sent; you can send it again.", img:"updates/v32.0/send.jpg" },
      { type:"new", icon:"✔", title:"Approve on the card", text:"Approvers see <b>Approve</b> / <b>Reject</b> on each pending order card (a rejection needs a reason). The result is e-mailed to the sales PIC. Approvers no longer see the New order button.", img:"updates/v32.0/approve.jpg" },
      { type:"imp", icon:"📄", title:"Plain approval e-mails", text:"New-account and order e-mails are now simple letters: \"Dear chị Tuyên,\" · the details line by line · document images inside the e-mail · CRM link · signature." }
    ]
  }),
  E({
    id:"2026-10-13-v31.9", version:"v31.9", date:"2026-10-13",
    title:"English text fixes in the visit form and photo block",
    summary:"The field-visit form, the account picker and the photo block no longer show Vietnamese text in English mode.",
    items:[
      { type:"fix", icon:"🌐", title:"Missing English text", text:"Open a field visit ▸ the Task Result hints (\"CBC (person met) recorded\"), the account picker (\"N results\") and the photo block (Open camera, Photo waiting to send, GPS note) are now in English." }
    ]
  }),
  E({
    id:"2026-10-13-v31.8", version:"v31.8", date:"2026-10-13",
    title:"Business trips: proposal only · TEST data screen no longer hangs",
    summary:"The <b>Approve trips</b> button is removed from the CRM — you only <b>propose</b> trips here; the Director approves through the Business Trip email. Admin TEST mode now shows a clear message with <b>Rebuild</b> / <b>Exit TEST</b> if the TEST data cannot be prepared.",
    items:[
      { type:"imp", icon:"🧳", title:"Approve trips removed", text:"The Approve trips button on the top bar is gone. Calendar ▸ <b>Propose a trip</b> works as before: the <b>Business Trip Approval Request</b> email goes to the Director, CC your head of department and you." },
      { type:"fix", icon:"🧪", title:"TEST data: no more endless loading", text:"Admin ▸ TEST: preparing the TEST data no longer fails on a validation rule (cell D5 of the trip sheet). If something still goes wrong the screen shows the reason with <b>Rebuild</b> and <b>Exit TEST</b> buttons instead of spinning forever." }
    ]
  }),
  E({
    id:"2026-10-13-v31.7", version:"v31.7", date:"2026-10-13",
    title:"Dental orders: the distributor is filled in by PIC",
    summary:"When a Dental sales order is created, the <b>Partner</b> (distributor) now follows the sales PIC automatically: Viet → Nam Dung, Vinh → S.P.I, Phuong chooses Meci or Viet Thai.",
    items:[
      {type:"imp", icon:"🏷", title:"Distributor filled in by PIC", text:"Open <b>Sales order ▸ New order</b> ▸ the <b>Partner</b> box is filled in from the PIC (Viet → Nam Dung, Vinh → S.P.I, both locked). For Phuong it becomes a short list: <b>Meci</b> or <b>Viet Thai</b>. Partner type is set to Distributor. Choosing another account changes the PIC and the distributor follows.", img:"updates/v31.7/npp-by-pic.jpg"}
    ]
  }),
  E({
    id:"2026-10-13-v31.6", version:"v31.6", date:"2026-10-13",
    title:"Instant other tasks, reliable field-visit dates, order approval and customer training (T&E)",
    summary:"Other tasks now appear the moment you save and are written to the ALL TASK sheet in the background. Field-visit tasks always keep their start date and photos land on the right task. Sales orders get an <b>Order Type</b> and a manager approval; Dental can log <b>customer training (T&E)</b>. The exchange rate is fixed at <b>26,700 VND/USD</b>.",
    items:[
      {type:"new", icon:"⚡", title:"Other tasks appear instantly", text:"Add, edit or delete an item in <b>Update ▸ Other tasks</b> ▸ it shows on screen at once; the app writes it to the ALL TASK sheet behind the scenes (a small chip shows <b>Saving…</b>). No signal? It retries by itself; a red chip lets you retry or discard. New items always get a start date (today) and a deadline.", img:"updates/v31.6/other-instant.jpg"},
      {type:"fix", icon:"📍", title:"Field visits keep their start date and photo", text:"Saving a field visit always fills the <b>Start date</b>. Updates, photos and deletes now identify the task by its number, account and PIC, so when another row on the sheet was removed the app finds the right task instead of writing to the wrong row. Tasks that had lost their date were repaired from the photo time stamp."},
      {type:"fix", icon:"📅", title:"Dates on the sheets are consistent", text:"Start / finish dates typed as month/day by mistake (e.g. 10/09 saved as 9 October) are corrected when the Start Month column confirms it, extra hours are removed and text dates become real dates — so weekly and per-day counts are right. The CRM files now read typed dates as day/month/year."},
      {type:"new", icon:"✔", title:"Order Type + manager approval (C5)", text:"Each order from 10/2026 has an <b>Order Type</b> (tender award · new account · consulting) and documents. Approvers open <b>Sales order ▸ Approve orders</b> ▸ approve one order or a whole month per PIC. Only approved orders count for C5 (fixed rate 26,700).", img:"updates/v31.6/order-approve.jpg"},
      {type:"new", icon:"🎓", title:"Customer training (T&E) — Dental", text:"Open <b>Presentation · Customer training ▸ Customer training (T&E)</b> ▸ <b>New session</b>: date, topic, product, attendees picked from the customer list. Sessions are saved to the Training Master; only <b>Completed</b> sessions with actual attendees and the 5-line review count for C10-03 / 04 / 05.", img:"updates/v31.6/te-form.jpg"},
      {type:"imp", icon:"🧾", title:"Fixed rate · visits with photos · presentation review", text:"The exchange-rate setting is gone (fixed 26,700 VND/USD). A visit counts for KPI only with a photo (Surgical Thailand excepted). A product presentation needs <b>Actual participant</b> > 0 and the fixed 5-line <b>Event review</b> before it can be saved."}
    ]
  }),
  E({
    id:"2026-10-13-v31.5", version:"v31.5", date:"2026-10-13",
    title:"Admin TEST mode: try every function with real saves and see where the data goes",
    summary:"For the Admin only. The CRM runs as a user named <b>TEST</b>: tasks, photos, customers, orders, reports, trips and new accounts are <b>really saved</b> under the name TEST, every e-mail goes only to the Admin, and a <b>Data flow</b> panel shows which file, tab and row each save went to. Nobody else sees TEST data and it is never counted in KPI.",
    items:[
      {type:"new", icon:"🧪", title:"Start TEST mode", text:"Click <b>TEST mode</b> on the top bar (phone: <b>More ▸ Tools</b>) ▸ pick the team whose CRM file receives the data ▸ pick a role: <b>Sales TEST</b>, <b>Manager</b> or <b>Director</b> ▸ <b>Start</b>. Photos are saved as <b>TEST_&lt;date&gt;_&lt;account&gt;_01.jpg</b>.", img:"updates/v31.5/test-mode-pick.jpg"},
      {type:"new", icon:"➜", title:"Data flow panel", text:"Click the yellow <b>TEST</b> button (bottom-left). Each save shows ① the action → ② the backend → ③ the file ▸ tab ▸ row (with a link) → ④ who the e-mail would normally go to — it is sent only to the Admin with <b>[TEST]</b> in the subject. A checklist ticks off each function tested.", img:"updates/v31.5/test-mode-flow.jpg"},
      {type:"new", icon:"✔", title:"Play the Director or the Manager", text:"Propose a trip as Sales TEST, switch to <b>Director</b> ▸ <b>Approve trips</b> ▸ approve it; submit a new account, switch to <b>Manager</b> ▸ approve it. Only TEST records can be approved — real ones still need the real Director / manager.", img:"updates/v31.5/test-mode-phone.jpg"},
      {type:"imp", icon:"🧹", title:"Delete test data", text:"In the Data flow panel click <b>Delete test data</b>: rows with PIC TEST, TEST trip proposals and their folders, and TEST_… photos / files are removed from the CRM files. Real data is never touched. <b>Exit TEST mode</b> returns to your own account. (The old <b>View as a sales person</b> mode, which saves nothing, is still in the same dialog.)"}
    ]
  }),
  E({
    id:"2026-10-12-v31.4", version:"v31.4", date:"2026-10-12",
    title:"Monthly report: everything you type or dictate is saved to the sheet",
    summary:"Fixed: in a monthly task, text entered with <b>Speak</b> (voice) was shown on screen but not sent to the sheet, and closing the panel without saving lost the text without warning.",
    items:[
      {type:"fix", icon:"🎤", title:"Voice and typed text are always saved", text:"Open <b>Monthly tasks</b> ▸ click an item ▸ type or press <b>Speak</b> in PLAN / RESULT ▸ <b>Save to Sheet</b>. Every box that changed is sent, and a message confirms the sheet row, e.g. <b>Saved to sheet 5. MONTHLY REPORT, row 102</b>.", img:"updates/v31.4/monthly-save.jpg"},
      {type:"imp", icon:"⚠", title:"No more lost text when closing", text:"If you close the panel (×, Esc or Close) with unsaved text, the app asks: <b>OK</b> = save to the sheet, <b>Cancel</b> = discard. Pressing Save twice no longer sends the item twice.", img:"updates/v31.4/monthly-drawer.jpg"},
      {type:"imp", icon:"📄", title:"Monthly report guide (PDF) and English labels", text:"Click <b>Send report</b> ▸ <b>Monthly report</b> ▸ pick the month ▸ <b>Send officially to the team</b>. The preview and the Compare tab are now fully in English. Step-by-step guide with screenshots: <b>Guide_Monthly_report_Thailand_Surgical_v31.4_EN.pdf</b>.", img:"updates/v31.4/monthly-send.jpg"}
    ],
    guide:"docs/Guide_Monthly_report_Thailand_Surgical_v31.4_EN.pdf", guideName:"Monthly report guide (Thailand Surgical)"
  }),
  E({
    id:"2026-10-12-v31.3", version:"v31.3", date:"2026-10-12",
    title:"Trip costs in several currencies, with a separate total for each",
    summary:"In the business trip request, each expense line now has its own currency (VND, THB or USD), and the total is added up separately for each currency.",
    items:[
      {type:"new", icon:"💱", title:"Pick a currency for each expense", text:"Click <b>Business trip proposal</b> ▸ <b>Estimated costs</b>: next to each amount, choose <b>VND</b>, <b>THB</b> or <b>USD</b>. The Thailand team starts with THB, Vietnam teams with VND.", img:"updates/v31.3/trip-currency.jpg"},
      {type:"imp", icon:"Σ", title:"Separate total for each currency", text:"The total shows one figure per currency, e.g. <b>4,585 THB · 1.200.000 VND</b>, never mixed. The approval email, the Business Trip file and the Approve trips list show the same totals."}
    ]
  }),
  E({
    id:"2026-10-12-v31.2", version:"v31.2", date:"2026-10-12",
    title:"Thailand team: trip costs in Thai Baht, expense names in English",
    summary:"In the business trip request, the Thailand team now enters estimated costs in <b>THB</b>, and every expense name is in English.",
    items:[
      {type:"imp", icon:"฿", title:"Estimated costs in THB", text:"Click <b>Business trip proposal</b> ▸ <b>Estimated costs (THB)</b>: amounts are shown as <b>4,585 THB</b> and the total as <b>Total estimated: … THB</b>. The proposal email to the approver also shows the costs in THB.", img:"updates/v31.2/trip-thb.jpg"},
      {type:"imp", icon:"✎", title:"Expense names in English", text:"Type in the description box to pick from the list: Air ticket, <b>Daily allowance</b> (was Per diem), Hotel, Taxi / Grab, Train / bus ticket, Customer entertainment, Seminar fee, Other expenses."}
    ]
  }),
  E({
    id:"2026-10-11-v31.1", version:"v31.1", date:"2026-10-11",
    title:"Smoother guides, and a Help button on the phone top bar",
    summary:"Step-by-step guides no longer lag or shrink the page on phones: the screen scrolls smoothly to the right place and only the button or field being explained is enlarged. On phones, the <b>?</b> button now sits in the top bar.",
    items:[
      {type:"fix", icon:"⚡", title:"Smooth, no lag", text:"Pick any guide: the screen scrolls smoothly, the yellow frame glides to the next step and small buttons are enlarged on their own. The page no longer shrinks or shows the activity feed on phones.", img:"updates/v31.1/mobile.jpg"},
      {type:"imp", icon:"❓", title:"Help button on the phone top bar", text:"On phones, tap <b>?</b> in the top bar (next to Approve trips) to open the guides. Admins open Test mode from More ▸ Tools.", img:""}
    ]
  }),
  E({
    id:"2026-10-11-v31.0", version:"v31.0", date:"2026-10-11",
    title:"Step-by-step guides for every feature",
    summary:"Click the <b>?</b> button in the top bar and pick a feature: the app dims the screen, zooms in on the exact place to click and walks you through each step.",
    items:[
      {type:"new", icon:"❓", title:"Guides list", text:"Click <b>?</b> in the top bar (phone: More ▸ Help) to open 14 guides: calendar, logging a field visit, other tasks, trips, customers, orders, new accounts, reports, KPI, weekly meeting… A yellow dot means a guide is new or just updated.", img:"updates/v31.0/catalog.jpg"},
      {type:"new", icon:"🔍", title:"Zooms in on each step", text:"Pick a guide: the app opens the right screen, zooms in on the field to fill and explains it. Use <b>Next</b> / <b>Back</b> or the arrow keys, <b>Exit</b> at any time. The Thailand team sees every guide in English.", img:"updates/v31.0/zoom.jpg"},
      {type:"imp", icon:"🔄", title:"Always in sync with the app", text:"Whenever a feature is added or changed, its guide is updated with it and shows an <b>Updated</b> label for 14 days. The old chapter-style manual is still at the bottom of the guides list.", img:""}
    ]
  }),
  E({
    id:"2026-10-10-v30.9", version:"v30.9", date:"2026-10-10",
    title:"Each team's data now lives in its own CRM file",
    summary:"Other tasks, field visits and business trips of the Dental, Surgical and Eyeless teams are no longer stored in the Marketing file. Everything stays in your team's CRM file. Nothing changes in how you use the app.",
    items:[
      {type:"imp", icon:"🗂", title:"Other tasks saved in your team's CRM file", text:"Click <b>＋</b> ▸ <b>Other tasks</b> as usual: tasks are now saved to the new <b>ALL TASK</b> sheet of your team's CRM file instead of the Marketing file. Your existing other tasks are moved there automatically, with no duplicates.", img:""},
      {type:"imp", icon:"📍", title:"Field visits and trips are no longer copied to Marketing", text:"Field visits stay in tab <b>6. WEEKLY REPORT</b> of your CRM file, and business trips are read directly from the Business Trip file. The weekly and monthly reports still list field visits and other tasks in separate sections.", img:""}
    ]
  }),
  E({
    id:"2026-10-10-v30.8", version:"v30.8", date:"2026-10-10",
    title:"Business trip proposals go to the Director, who can approve them in the CRM",
    summary:"Trip proposal emails from the CRM now use the same <b>Business Trip Approval Request</b> format as the Business Trip system and go straight to the Director. The Director can approve several proposals at once in the CRM or Report Hub, and each proposer gets their own approval email.",
    items:[
      {type:"imp", icon:"📨", title:"One proposal email format, sent to the Director", text:"Click <b>Business trip proposal</b> and send as usual. The email now uses the standard Business Trip format (trip table, Equipment Commitment, Click here to review), To the Director and CC your Head of Department and you. Every proposal is also logged in the <b>Business Trip Log</b> tab of your team's CRM file.", img:""},
      {type:"new", icon:"✈️", title:"Director: Approve trips button", text:"The Director sees <b>Approve trips</b> in the top bar, with a red badge showing how many proposals are waiting. While any proposal is waiting, the list opens once a day.", img:"updates/v30.8/btn.jpg"},
      {type:"new", icon:"✅", title:"Approve several proposals at once", text:"Tick the proposals (or <b>Select all</b>), add a note if needed, then click <b>Approve</b> or <b>Reject</b>. A rejection needs a reason. Each proposer gets their own email, and every approved trip gets its document folder automatically.", img:"updates/v30.8/list.jpg"}
    ]
  }),
  E({
    id:"2026-10-08-v30.7", version:"v30.7", date:"2026-10-08",
    title:"Field photos instant & never lost + clear form fields",
    summary:"Saving a field visit task with a photo no longer waits for the server, and nothing is lost without signal. Every form field now has a clear frame. <b>Surgical Thailand does not take field photos</b>, so for that team only the instant saving and the clearer forms apply.",
    items:[
      {type:"fix", icon:"⏳", title:"Cause of the slow photo upload", text:"The text and the photo were sent in one big request, and the app waited while the server uploaded the photo to Drive, looked up the GPS address and wrote the Sheet. On weak 4G or with a busy server this took minutes; a timeout meant nothing was saved.", img:"updates/v30.6/photo_flow.jpg"},
      {type:"imp", icon:"⚡", title:"Now: tap Save = done", text:"Tap <b>Save to Google Sheet</b> (new task, task update or <b>Send photo now</b>): the form closes at once and the task appears on your calendar. The text is sent first in a few seconds; the photo follows in the background."},
      {type:"imp", icon:"📶", title:"No signal? Nothing is lost", text:"Tasks and photos are stored on the phone until Google Sheet confirms, and are sent automatically when the network is back — even after closing the app. The chip at the bottom shows what is still being sent; nothing is sent twice."},
      {type:"imp", icon:"👥", title:"Which teams", text:"Dental, Surgical (Vietnam) and Eyeless: all of the above, including field photos. <b>Surgical Thailand does not take field photos</b>, so for this team only the instant task saving applies."},
      {type:"fix", icon:"🔲", title:"Clear frames on every form field", text:"Before, many fields in pop-up forms (Plan, Type task, Sales Process…) had no frame until you tapped them, so it was easy to miss one. Now every field has a visible frame, drop-down lists show a ▾ arrow and the field you are typing in is highlighted.", img:"updates/v30.7/fields.jpg"}
    ]
  }),
  E({
    id:"2026-10-08-v30.5", version:"v30.5", date:"2026-10-08",
    guide:"docs/Guide_New_accounts_v30.5_EN.pdf", guideName:"MMH_CRM_New_Accounts_Guide_v30.5_EN.pdf",
    guideVi:"docs/HD_Mo_moi_SKU_moi_v30.5_VN.pdf", guideViName:"MMH_CRM_HD_Mo_moi_v30.5_VN.pdf",
    title:"New accounts: cleaner tab and clear manager approval",
    summary:"The <b>New accounts &amp; SKUs</b> tab is simpler, and line managers / the Director can review each case with its evidence on screen and <b>Approve</b>, <b>Return for changes</b> or <b>Reject</b>. Approved cases count for the new-account KPI (C1-01 … C1-05, C2-03).",
    items:[
      {type:"imp", icon:"🧭", title:"Cleaner New accounts tab", text:"Small KPI cards per PIC, one filter bar (All · To review · Pending · Changes requested · Draft · Approved · Rejected + PIC and month) and a compact case list.", img:"updates/v30.5/new_layout.jpg"},
      {type:"new", icon:"✅", title:"Review with evidence on screen (managers)", text:"Open the e-mail or <b>New accounts ▸ To review</b>: each case shows what the sales rep sent, the <b>4 KPI conditions</b> checked automatically and the <b>evidence in large view</b>. Then <b>Approve</b> (counts for KPI), <b>Return for changes</b> (evidence kept) or <b>Reject</b>.", img:"updates/v30.5/review.jpg"},
      {type:"new", icon:"↩️", title:"Returned cases: complete and resend (sales)", text:"A returned case shows <b>Changes requested</b> with the manager's comment. Click <b>Edit</b>, add what is missing, then <b>Send for approval again</b>.", img:"updates/v30.5/returned.jpg"},
      {type:"imp", icon:"✉️", title:"One e-mail per update (Admin)", text:"<b>Send update email</b> now sends one chosen update, with the update guide (English and Vietnamese) and the complete English user guide attached."}
    ]
  }),
  E({
    id:"2026-10-08-v30.4", version:"v30.4", date:"2026-10-08",
    guide:"docs/HDSD_MMH_CRM_v30.4.pdf",
    title:"Thailand team: MMH CRM fully in English",
    summary:"For the Thailand Surgical team, every screen, form and reminder of MMH CRM is now in English — including business trips, KPI and the quarterly self-assessment.",
    items:[
      {type:"imp", icon:"🌐", title:"Everything in English for the Thailand team", text:"KPI &amp; Targets (KPI names, charts, details), the monthly KPI report email, reminders (KPI report, self-assessment, accounting deadlines) and the <b>Business trip request</b> form (expense items such as Air ticket, Per diem, Hotel) are now in English.", img:"updates/v30.4/kpi_en.jpg"},
      {type:"new", icon:"📝", title:"Quarterly self-assessment in English", text:"<b>KPI &amp; Targets ▸ Setting Expectation</b> → fill in your self-assessment → <b>Download Word file</b>. The form and the Word file are in English, with your KPIs of the quarter filled in.", img:"updates/v30.4/se_en.jpg"},
      {type:"imp", icon:"📘", title:"English user guide", text:"Update notices of MMH CRM are now always in English, and the full user guide (PDF) is available in English — click <b>User guide (PDF)</b> below."}
    ]
  }),
  E({
    id:"2026-10-07-v30.3", version:"v30.3", date:"2026-10-07",
    guide:"docs/HDSD_MMH_CRM_v30.4.pdf",
    title:"What's new & update emails",
    summary:"The <b>What's new</b> button on the top bar shows every update; Admins can email the updates with the user guide attached.",
    items:[
      {type:"new", icon:"✨", title:"What's new", text:"Click <b>What's new</b> on the top bar (on phones: <b>More ▸ What's new</b>) to see every update of MMH CRM with screenshots.", img:"updates/v30.3/co_gi_moi.jpg"},
      {type:"new", icon:"✉️", title:"Update email with user guide (Admin)", text:"Admins can send the update summary by email to all CRM users, with the full user guide (PDF) attached."}
    ]
  }),
  E({
    id:"2026-10-07-v30.2", version:"v30.2", date:"2026-10-07",
    title:"Company Total KPI, clearer KPI view, private calendar",
    summary:"Managers can see the company <b>Total KPI</b>. The KPI tab shows clearly whose KPI you are viewing. The calendar shows only your own training sessions and business trips.",
    items:[
      {type:"new", icon:"📊", title:"Company Total KPI (Admin, Director, managers)", text:"<b>KPI &amp; Targets</b> ▸ <b>Total KPI</b>: company sales, scores of the four perspectives, strategic objectives, company KPIs and each member's result.", img:"updates/v30.2/total_kpi.jpg"},
      {type:"imp", icon:"👤", title:"Clear KPI view", text:"The <b>Viewing KPI of</b> bar highlights the selected person. Colours follow the KPI file: &lt; 90% · 90–100% · 100–120% · &gt; 120%. Sales not yet closed by accounting show <b>Not closed</b>."},
      {type:"imp", icon:"🔒", title:"Private calendar", text:"Training sessions are visible only to the trainer and invited attendees. Other people's business trips are hidden; managers can show them with <b>Other people's trips</b>.", img:"updates/v30.2/cong_tac_an.jpg"}
    ]
  }),
  E({
    id:"2026-10-07-v30.1", version:"v30.1", date:"2026-10-07",
    title:"Consistent design, Today view, instant trip form",
    summary:"All tabs share one clean style. Phones get a <b>Today</b> button in the middle and a floating <b>＋</b> button at the bottom right. The business trip form opens instantly.",
    items:[
      {type:"new", icon:"📅", title:"Today (mobile)", text:"The middle button of the bottom bar, <b>Today</b>, shows today's visits, trips, other tasks and training, plus overdue and upcoming tasks. The <b>＋</b> quick-add button now floats at the bottom right.", img:"updates/v30.1/hom_nay.jpg"},
      {type:"imp", icon:"🧭", title:"Consistent, clean design", text:"All tabs share one calm style on desktop and mobile; the customer list on phones is shown as simple cards.", img:"updates/v30.1/khach_hang.jpg"},
      {type:"imp", icon:"✈️", title:"Instant business trip request", text:"<b>Business trip request</b> opens immediately — no more loading box."},
      {type:"new", icon:"🔔", title:"Reminders", text:"Reminders for accounting document deadlines, the monthly KPI report (2nd) and the quarterly self-assessment (9th of the first month of the quarter, before 17:00)."}
    ]
  }),
  E({
    id:"2026-10-07-v30.0", version:"v30.0", date:"2026-10-07",
    title:"Cleaner design, mobile field work, sign-in fix",
    summary:"Calmer colours and simple line icons. Today's field visits have <b>Take photo</b> and <b>Report result</b> buttons. Sign-in works even when Chrome uses another Gmail account.",
    items:[
      {type:"imp", icon:"🎨", title:"Cleaner design", text:"Calm colours and simple line icons; calendar cards show the task type with one coloured bar and the status with a small dot."},
      {type:"new", icon:"📷", title:"Faster field updates on mobile", text:"Today's field visits have <b>Take photo</b> (opens the camera) and <b>Report result</b> buttons; trips have <b>Trip report</b>. The calendar jumps to today.", img:"updates/v30.0/dia_ban.jpg"},
      {type:"fix", icon:"📱", title:"Sign-in fixed on phones", text:"Signing in works even when Chrome is logged in to another Gmail account."}
    ]
  })
];
})();
