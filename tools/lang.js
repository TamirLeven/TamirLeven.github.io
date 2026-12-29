/* English / Hebrew switch for the web tools. Translates what is on screen; the tools' logic is untouched. */
(function () {
  "use strict";
  const params = new URLSearchParams(location.search);
  const he = params.get("lang") === "he";
  const btn = document.createElement("a");
  const q = new URLSearchParams(params);
  if (he) q.delete("lang"); else q.set("lang", "he");
  btn.href = "?" + q.toString();
  btn.textContent = he ? "English" : "עברית";
  btn.id = "langSwitch";
  btn.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:9999;background:#14161a;color:#e5f100;padding:8px 14px;border-radius:20px;font:700 13px system-ui,sans-serif;text-decoration:none;box-shadow:0 2px 8px #0005";
  document.body.append(btn);
  if (he) return;
  document.documentElement.lang = "en";
  document.documentElement.dir = "ltr";

  // [Hebrew, English]. A RegExp is used where the sentence carries numbers or names.
  const T = [
  // Activity Order Fixer
  ["מסדר את הפעילויות בקובץ", "Sorts the activities in"], ["לפי כללי הצוות. הכל רץ בדפדפן שלך – שום קובץ לא נשלח לשום מקום.", "by the team's rules. Everything runs in your browser; no file is sent anywhere."],
  ["גררו לכאן את קובץ ה-ZIP של הקונפיגורציה (או ActivitiesDefinitions.json)", "Drop the configuration ZIP (or ActivitiesDefinitions.json) here"], ["או לחצו כדי לבחור קובץ · הפלט יורד כקובץ ZIP מוכן להעלאה", "or click to choose a file · the output is a ZIP ready to upload"],
  ["איך הסדר נקבע? (כללים)", "How is the order decided? (rules)"], ["פעילויות מאותה קבוצה (", "Activities of the same group ("], [") תמיד צמודות זו לזו.", ") always stay together."],
  ["בתוך קבוצה הסדר קבוע לפי סוג האלמנט:", "Within a group the order is fixed by element type:"], ["קבוצות מיוחדות (סטרוקטורליות – השם אינו מתחיל במספר, כגון", "Special (structural) groups, whose name does not start with a number, such as"], ["תמיד ראשונות, בסדר מילוני.", "come first, alphabetically."],
  ["שאר הקבוצות (", "Other groups ("], ["- שם", "- name"], [") בסדר מילוני, כאשר קבוצה", ") are alphabetical, with group"], ["ראשונה ביניהן (ניתן לכבות בהגדרה למעלה, כי זה משתנה בין פרויקטים).", "first among them (can be turned off above, as it varies between projects)."],
  ["אופציונלי: קבוצות", "Optional: groups"], ["ללא התקדמות", "without progress"], ["(לפי שמות או קובץ JSON) מוצבות אחרונות, אחרי הקבוצות עם התקדמות, עם אותם כללים (153 ראשונה, ואז מילוני).", "(by name or a JSON file) go last, after groups with progress, under the same rules (153 first, then alphabetical)."],
  ["סוג האלמנט נקרא מתחילת שם הפעילות (למשל", "The element type is read from the start of the activity name (for example"], ["פעילות בקבוצה רגילה שהסוג שלה לא מזוהה", "An activity in a regular group whose type is not recognised"], ["לא תזוז ממקומה", "stays where it is"], [/ותסומן באדום\..*$/, "and is marked in red."],
  ["קבוצה 153 תמיד ראשונה", "Group 153 always first"], ["בין הקבוצות הרגילות", "among regular groups"], ["(כבו אם בפרויקט הזה 153 צריכה להיות במקומה המילוני)", "(turn off if 153 should stay in alphabetical place)"],
  ["אלמנטים שלא ייחשבו חשודים", "Elements not to flag"], [/^אלמנט שסוגו לא ברשימת.*$/, "An element whose type is not in the fixed list (for example Access Panel) is flagged. Add its name here to stop that; it still keeps its place."],
  ["למשל: Access Panel", "e.g. Access Panel"], ["הוספה", "Add"], ["פעילויות ללא התקדמות (אופציונלי)", "Activities without progress (optional)"], [/^קבוצות פעילויות ללא התקדמות יוצבו.*$/, "Groups without progress go last, after special groups and groups with progress. List group names or load a JSON file."],
  ["שמות קבוצות (אחת בכל שורה, או מופרדות בפסיק)", "Group names (one per line, or comma separated)"], ["או קובץ JSON של פעילויות ללא התקדמות", "or a JSON file of activities without progress"], ["בחירת קובץ…", "Choose file…"], ["החלה", "Apply"], ["ניקוי", "Clear"],
  ["קובץ אחר", "Another file"], ["JSON בלבד, ללא ZIP", "JSON only, no ZIP"], ["JSON בלבד", "JSON only"], ["⬇ הורדת ZIP מסודר", "⬇ Download sorted ZIP"], ["הסדר החדש", "New order"], ["חיפוש קבוצה / פעילות…", "Search group / activity…"], ["הצג רק מסומנות", "Show flagged only"], ["פתח הכל", "Expand all"], ["סגור הכל", "Collapse all"], ["הצג הכל", "Show all"],
  ["· הסדר משנה רק את מיקום הפעילויות במערך – שום שם או ערך אחר לא משתנה", "· only the position of activities changes; no name or other value is touched"],
  ["✔ הקובץ סודר. שום שם, תלות או ערך אחר לא שונה – רק מיקום הפעילויות במערך.", "✔ File sorted. No name, dependency or other value changed, only the order."], ["הקובץ כבר מסודר לפי הכללים – אין שינוי בסדר.", "The file already follows the rules; nothing moved."],
  [/קבוצות פעילויות \((\d+) פעילויות\) היו במקום לא נכון בקובץ המקורי/, "activity groups ($1 activities) were out of place in the original file"], [/(\d+) קבוצות פעילויות/, "$1 activity groups"],
  ["פעילויות בודדות שסוג האלמנט שלהן היה בסדר לא נכון בתוך הקבוצה", "Single activities whose element type was out of order inside the group"], ["– לפירוט", "– details"], ["פעילויות בודדות לבדיקה", "single activities to check"], ["קבוצות שהיו במקום לא נכון", "groups were out of place"], ["קבוצות פעילויות", "activity groups"], ["פעילויות שהוזזו", "Moved activities"], ["מקום בקובץ המקורי", "Original position"], ["מקום חדש", "New position"],
  ["אף קבוצה שלמה לא הייתה במקום לא נכון.", "No whole group was out of place."], ["⬇ הורדת דוח מלא של כל המסומנות (CSV)", "⬇ Download the full flagged report (CSV)"], ["#חדש", "New #"], ["#מקורי", "Original #"],
  ["153 – ראשונה", "153 – first"], [/\(היה (\d+)\)/, "(was $1)"], ["(ללא שינוי)", "(unchanged)"], ["קבוצה במקום לא נכון", "group out of place"], ["סדר לא נכון", "wrong order"], ["(ללא קבוצה)", "(no group)"], ["ללא קבוצה", "no group"], ["לא מזוהה", "unknown"], ["מסומנות", "flagged"], ["מיוחדת", "special"], ["רגילה", "regular"], ["פעילויות", "activities"], ["פעילות", "Activity"], ["קבוצה", "Group"], ["לא נמצאו תוצאות.", "No results."], ["הרשימה ריקה.", "The list is empty."],
  ["הקבוצה (או חלק ממנה) הייתה במקום לא נכון בקובץ", "The group (or part of it) was out of place in the file"], ["סוג האלמנט הופיע בסדר לא נכון בתוך הקבוצה", "Element type was out of order inside the group"], ["סוג אלמנט לא מזוהה – נשארה במקומה בתוך הקבוצה", "Unknown element type; kept its place in the group"], [/^אין activity_group.*$/, "No activity_group; kept next to the previous activity"],
  [/(\d+) מתוך (\d+)/, "$1 of $2"], [/(\d+) לינקים נשארו בלי שם/, "$1 links left without a name"], [/(\d+) לינקים נשארו בלי קבוצה/, "$1 links left without a group"], [/אזהרה: (\d+) המלצות על שיוכים קיימים/, "Warning: $1 recommendations on existing assignments"],
  // F62 checker
  ["בודק שמות של Element ו-Activity בפרויקט F62 מול חוקי השמות. רץ כולו בדפדפן, בלי התקנה, ושום מידע לא נשלח החוצה.", "Checks Element and Activity names of an F62 project against the naming rules. Runs in the browser; nothing is sent out."],
  ["הדבקת שמות", "Paste names"], ["גרור לכאן קובץ, או לחץ לבחירה", "Drop a file here, or click to choose"], ["קובץ Translations בודק Element + Activity + הצלבות. ZIP / JSON בודקים Element בלבד.", "A Translations file checks Element + Activity and cross-checks. ZIP / JSON check Element only."], ["סוג השמות:", "Name type:"], ["טען דוגמה", "Load example"], ["נקה", "Clear"], ["בדוק", "Check"], ["שם אחד בכל שורה · Ctrl + Enter לבדיקה", "One name per line · Ctrl + Enter to check"],
  ["מה נחשב שם תקין?", "What is a valid name?"], ["ובפאזה 1+2 גם", "and for phase 1+2 also"], ["בסוף. ב-", "at the end. "], ["אין סיומת", "has no suffix"], ["או", "or"], ["הסיומת חובה.", "The suffix is required."],
  ["בדיוק כמו ברשימה, כולל אותיות גדולות וקטנות (", "exactly as in the list, including capitals ("], [", לא", ", not"], ["). רק", "). Only"], [/^יכולים לקבל/, "can take"],
  ["בדיוק 3 ספרות, וקיים ב-Project System (כשהוא נמצא בקובץ).", "exactly 3 digits, present in Project System (when in the file)."], ["2 תווים, בדרך כלל אותיות (ספרה מותרת, כמו", "2 characters, usually letters (a digit is allowed, like"], [").", ")."], ["בדיוק 3 אותיות.", "exactly 3 letters."],
  ["רווחים:", "Spaces:"], ["סביב המקף אחרי ה-Type בדיוק", "around the hyphen after Type, exactly"], ["(רווח, מקף, רווח). בתוך הקוד מקפים בלי רווחים. לפני ה-Phase:", "(space, hyphen, space). No spaces inside the code. Before Phase:"], ["בלבד.", "only."],
  ["חריג", "Warning"], [/^\(מסומן ולא שגיאה\):.*$/, "(marked, not an error): Type not in the list, Activity without Phase, unknown UPN, Element without a matching Activity (and vice versa), duplicate."], ["לא נבדק:", "Not checked:"], ["שמות בלי קוד (כמו", "Names without a code (like"], [") מדולגים.", ") are skipped."],
  ["חיפוש בשם / בהערה", "Search name / note"], ["העתק שמות מתוקנים", "Copy corrected names"], ["הורד CSV (נפתח באקסל)", "Download CSV (opens in Excel)"],
  [/"(.+)" ברשימת ה-Elements שמתעלמים מהם ב-F62/, '"$1" is on the F62 ignored Elements list'], ["שם בלי קוד UPN-SYSTEM-TRADE - לא נבדק", "No UPN-SYSTEM-TRADE code; not checked"], ["חסר ' - ' (רווח, מקף, רווח) בין הסוג לקוד", "Missing ' - ' between type and code"],
  [/"(.+)" לא יכול לקבל Large\/Small Bore.*/, '"$1" cannot take Large/Small Bore'], [/אותיות גדולות\/קטנות או רווחים בסוג: "(.+)" צריך להיות בדיוק "(.+)"/, 'Capitals or spaces in type: "$1" should be "$2"'], [/חריג: הסוג "(.+?)" לא ברשימת ה-F62(?: \(הכוונה אולי ל-"(.+?)"\?\))?/, (m, a, b) => 'Warning: type "' + a + '" is not on the F62 list' + (b ? ' (did you mean "' + b + '"?)' : "")],
  ["אחרי הסוג חייב להיות ' - ' - בדיוק רווח אחד מכל צד", "Type must be followed by ' - ' with one space each side"], [/הסיומת "(.+?)" לא כתובה נכון - צריך בדיוק/, 'Suffix "$1" is written wrongly; it must be'], ["ב-Phase 3 של Element אין שום סיומת - יש להסיר את ' - Phase 3'", "Phase 3 Elements have no suffix; remove ' - Phase 3'"],
  [/סיומת לא חוקית "(.+?)" - מותר רק ללא סיומת \(Phase 3\) או/, 'Invalid suffix "$1"; only none (Phase 3) or'], [/סיומת לא חוקית "(.+?)" - מותר רק " - Phase 1\+2" או/, 'Invalid suffix "$1"; only " - Phase 1+2" or'], ["חריג: חסרה סיומת Phase (' - Phase 1+2' או ' - Phase 3')", "Warning: Phase suffix missing (' - Phase 1+2' or ' - Phase 3')"],
  ["חסר קוד UPN-SYSTEM-TRADE", "UPN-SYSTEM-TRADE code missing"], [/הקוד "(.+?)" צריך להיות בדיוק שלושה חלקים:/, 'Code "$1" needs exactly three parts:'], ["בתוך הקוד אסור רווחים סביב המקפים (למשל 132-MX-HHI)", "No spaces around hyphens inside the code (e.g. 132-MX-HHI)"], [/UPN "(.+?)" צריך להיות בדיוק 3 ספרות/, 'UPN "$1" must be exactly 3 digits'], [/SYSTEM "(.+?)" - לרוב 2 תווים, כאן (\d+)\. חריג/, 'SYSTEM "$1" is usually 2 characters, here $2. Warning'], [/SYSTEM "(.+?)" צריך להיות אותיות באנגלית/, 'SYSTEM "$1" must be English letters'], [/TRADE "(.+?)" צריך להיות בדיוק 3 אותיות באנגלית/, 'TRADE "$1" must be exactly 3 English letters'], [/- בדרך כלל באותיות גדולות/, "is usually upper case"],
  [/כפילות - כבר מופיע בשורה (\d+)/, "Duplicate of line $1"], [/חריג: UPN (\S+) לא קיים ב-Project System/, "Warning: UPN $1 is not in Project System"], ["חריג: אין Activity עם אותו קוד ואותה Phase", "Warning: no Activity with the same code and Phase"], ["חריג: אין Element עם אותו קוד ואותה Phase", "Warning: no Element with the same code and Phase"],
  [/✖ לא הכול תקין – (\d+) שמות לא תקינים/, "✖ Not all valid: $1 invalid names"], ["✔ כל השמות שנבדקו תקינים", "✔ All checked names are valid"], [/נבדקו (\d+) שמות/, "$1 names checked"], [/(\d+) תקינים/, "$1 valid"], [/(\d+) חריגים/, "$1 warnings"], [/(\d+) לא תקינים/, "$1 invalid"],
  ["לא תקין", "Invalid"], ["תקין", "Valid"], ["מתעלמים", "Ignored"], ["דולג", "Skipped"], ["הכול", "All"], ["אין שורות להצגה", "No rows"], ["תוצאה", "Result"], ["הערות", "Notes"], ["תיקון מוצע", "Suggested fix"], [/^שם$/, "Name"], ["העתק", "Copy"], [/הצג עוד \((\d+) נוספות\)/, "Show $1 more"], ["שגיאה:", "Error:"], ["הועתקו השמות (עם התיקונים המוצעים)", "Names copied with suggested fixes"], ["הועתק", "Copied"], ["קובץ", "File"],
  // MCS Link Namer
  ["התחלה מחדש", "Start over"], [/^מטפל בלינקים חדשים.*$/, "Handles new unnamed links after a model update using the Link Name in the MCS reports: names them or assigns them to a group. Your files stay on your computer."], ["גרור לכאן את קובץ הקלאסיפיקציה (JSON או ZIP) ואת כל דוחות ה-MCS", "Drop the classification file (JSON or ZIP) and all MCS reports here"], ["או לחץ לבחירת קבצים. אפשר הכול יחד או בכמה פעמים, ואפשר לגרור תיקייה שלמה.", "or click to choose files, together or in batches; a whole folder works too."],
  ["קלאסיפיקציה (JSON / ZIP)", "Classification (JSON / ZIP)"], ["דוחות MCS (HTML)", "MCS reports (HTML)"], ["עוד לא נטען", "Not loaded yet"], ["עוד לא נטענו", "Not loaded yet"], ["סוג הפרויקט:", "Project type:"], ["שם לכל לינק", "A name per link"], ["שיוך לקבוצות (UPN-System-Trade)", "Group by UPN-System-Trade"], ["זוהה אוטומטית מהקובץ", "detected from the file"], ["נבחר ידנית", "chosen manually"],
  ["נשארו לטיפול ידני", "left for manual work"], ["אזהרות על שיוכים קיימים", "warnings on existing assignments"], ["שויכו לקבוצה אוטומטית", "grouped automatically"], ["קיבלו שם אוטומטית", "named automatically"], ["לינקים בלי קבוצה שהסוכן שייך", "ungrouped links the tool assigned"], ["לינקים בלי שם שהסוכן מילא", "unnamed links the tool filled in"], ["✓ אין מה לעשות ידנית", "✓ Nothing to do by hand"], ["✓ לא נמצאו אי-התאמות", "✓ No mismatches"], ["לא שונו. כדאי לבדוק אותם בתיבה למטה", "Not changed; check the box below"],
  ["את אלה צריך לשייך ידנית במערכת. הם נשארים בקובץ ללא שינוי.", "Assign these by hand in the system. They stay unchanged in the file."], ["למה", "Why"], ["לינקים דומים נמצאים ב", "Similar links are in"], ["העתקת הרשימה", "Copy list"], ["העתקת הטבלה", "Copy table"],
  ["לינקים שכבר היה להם שיוך לפני העדכון. הם לא משתנים אוטומטית. סמן רק את מה שאתה רוצה לתקן.", "Links assigned before the update. They never change automatically; tick only what you want fixed."], [/^⚠ שים לב:.*$/, "⚠ Changing old links can harm the existing configuration. Check before you do it."], ["דורש את ההחלטה שלך", "Needs your decision"], ["שום דבר כאן לא משתנה בלי שתבחר.", "Nothing here changes unless you choose."], [/^כל לינק ששונה בעקבות.*$/, "Every link changed by the tool and every new link (➕) in the MCS, once each."],
  ["חיפוש לפי שם, קבוצה או Document ID", "Search by name, group or Document ID"], ["הורדת ZIP להעלאה", "Download ZIP to upload"],
  [/כל הלינקים בעדכון הזה \((\d+)\)/, "All links in this update ($1)"], [/(\d+) דוחות CU נטענו\. ודא שאלה כל ה-CU בפרויקט\./, "$1 CU reports loaded. Make sure these are all the project's CUs."], [/([\d,]+) לינקים/, "$1 links"], ["מה קרה", "What happened"], ["קבוצה / שם עכשיו", "Group / name now"], ["לינקים בקבוצה", "Links in group"],
  ["נוסף לקבוצה", "added to group"], ["קיבל שם", "named"], ["שונה לפי בחירתך", "changed by you"], ["כבר היה משויך, לא שונה", "already assigned"], ["לשיוך ידני במערכת", "assign by hand"], ["לא קיים ב-JSON", "not in JSON"], ["➕ חדש ב-MCS", "➕ new in MCS"], ["➕ חדש בעדכון", "➕ new in update"], ["קבוצה חדשה", "new group"], ["לפי ההורה", "by parent"], ["כל ה-CU", "All CUs"], ["1 (בודד)", "1 (single)"], ["חדשה", "new"],
  [/לינקים ישויכו לקבוצה/, "links will be grouped"], [/(\d+) לינקים יקבלו שם, ולא נשארו לינקים בלי שם/, "$1 links will be named; none left unnamed"], [/(\d+) לינקים יקבלו שם, (\d+) יישארו בלי שם/, "$1 links will be named, $2 stay unnamed"], [/^מוכן:/, "Ready:"], [/(\d+) שמות בקובץ\. שאר הקובץ נשאר ללא שינוי\./, "$1 names in the file. The rest is unchanged."], [/לינקים חדשים\./, "new links."], ["אין שינויים להורדה.", "Nothing to download."], ["אין לינקים בלי שם, אין מה לעדכן", "No unnamed links; nothing to update"], [/הקובץ ירד לתיקיית ההורדות:/, "Downloaded:"], ["קורא קבצים…", "Reading files…"]
  ];
  // longer phrases first, so short words never break a sentence
  const size = r => (r[0].source || r[0]).length;
  T.sort((a, b) => size(b) - size(a));
  const heb = /[\u0590-\u05ff]/;
  function tr(s) {
    if (!heb.test(s)) return s;
    for (const [from, to] of T) {
      s = typeof from === "string" ? s.split(from).join(to) : s.replace(from, to);
      if (!heb.test(s)) break;
    }
    return s;
  }
  function walk(n) {
    if (n.id === "langSwitch") return;
    if (n.nodeType === 3) { const t = n.nodeValue.trim(); if (heb.test(t)) { const r = tr(t); if (r !== t) n.nodeValue = n.nodeValue.replace(t, () => r); } return; }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) return;
    for (const a of ["placeholder", "title"]) { const v = n.getAttribute(a); if (v && heb.test(v)) { const r = tr(v); if (r !== v) n.setAttribute(a, r); } }
    n.childNodes.forEach(walk);
  }
  walk(document.body);
  new MutationObserver(list => list.forEach(m => {
    if (m.type === "childList") m.addedNodes.forEach(walk); else walk(m.target);
  })).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title"] });
})();
