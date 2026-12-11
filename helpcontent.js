// helpcontent.js — the Help panel's content + the pure section-state logic.
//
// DOM-free by design (same contract as cellfilter.js / exportscope.js): the
// section structure is plain data and the open/collapsed defaults are pure
// functions, so `node --test` exercises them directly
// (tests/test_helpcontent.mjs). app.js owns all rendering.
//
// This is the in-app User Guide. Keep it complete and aligned with user-visible
// behavior in the same change that adds or updates a feature. Inline markup is
// intentionally limited to <b>; block structure is typed:
//   {t:'p',    html}            paragraph
//   {t:'note', html}            dimmed small-print paragraph (§5 intro)
//   {t:'h3',   html}            sub-heading inside a section ("Filters")
//   {t:'ul',   items:[html,…]}  bullet list
//   {t:'table', head:[…], rows:[[…],…]}  the keyboard/mouse reference

export const HELP_SECTIONS = [
  {
    id: 'start',
    title: '1. Getting started',
    blocks: [
      { t: 'p', html: 'Unlock the tool with three things:' },
      { t: 'ul', items: [
        '<b>Your name</b> — every label you create is attributed to it. Use the same spelling every time, or your work will be split across two identities.',
        '<b>Project</b> — choose the project at the top of the page before signing in. It determines the available maps and keeps annotations separate.',
        '<b>Passcode</b> — provided by the project organizer.',
      ] },
      { t: 'p', html: '<b>Project → Map</b>: <b>EPAS_2026_Q2</b> and <b>Test</b> contain Erbil; <b>Aleppo_2026_Q2</b> contains Aleppo; <b>Dezful_2026_Q2</b> contains Dezful; <b>Mashhad_2026_Q2</b> contains Mashhad; <b>Oman_2026_Q2</b> contains Oman; <b>Sinjar_Mosul_2026_Q2</b> contains Sinjar-Mosul. The Map dropdown shows only maps belonging to the selected project. Labels, completion, approval, history, snapshots and drafts stay within that project and map. Use the Project dropdown to switch projects while staying signed in with the same name and role. Each project retains its own map view, filters and annotations. If you have unsaved edits, choose Save, Discard or Cancel before switching. Finish or retry pending saves and close action dialogs before switching.' },
      { t: 'p', html: 'After unlocking you see the <b>overall view</b>: the full swath image with a grid of cells. The color legend in the top bar applies everywhere: <b>green = your marks, orange = other people\'s marks</b>.' },
    ],
  },
  {
    id: 'overall',
    title: '2. Overall view',
    blocks: [
      { t: 'ul', items: [
        '<b>Pan</b> with either mouse button (drag) · <b>zoom</b> with the wheel · <b>click a cell</b> to open it for labeling.',
        'On maps with detailed overview imagery, zooming automatically loads sharper views appropriate to the location (Erbil: <b>50, 25, 12.5 and 6.25 m/pixel</b>; Aleppo, Dezful, Mashhad, Oman and Sinjar-Mosul: <b>16 and 8 m/pixel</b>). Allow the imagery to load as you zoom. Aleppo, Dezful, Mashhad, Oman and Sinjar-Mosul retain the same imagery across zoom levels, consistent with each prediction crop. Open a cell for the full <b>2 m/pixel</b> crop and labeling tools; the overall map stops at a coarser level.',
        '<b>Layer toggles</b> (top bar): the model\'s probability <b>Heatmap</b>, <b>Original labels</b> (original shaft points, including saved corrections), <b>User labels</b> (everyone\'s labels), <b>Accurate TIFs</b> (green = cells whose imagery was verified well-aligned), and <b>Filter mask</b> (see below).',
        '<b>Model</b> (above the left cell list) — chooses the prediction view. Erbil keeps <b>Default model</b> (the original model) and <b>Trial095 best</b> (the later best checkpoint); Aleppo and Dezful keep <b>Trial095 best · exclude nodata</b>. All three maps add five views from the models trained on the November 2026 multi-city data: <b>Baseline · ResNet-34</b>; <b>One model · ResNet-50</b>; <b>One model · 8 views</b> (the same model averaged over 8 rotated and mirrored copies of each crop); <b>Two models · ResNet-50 + ConvNeXt-T</b> (the average of two models); and <b>Two models · 8 views</b>. The earlier views keep their existing predictions. Mashhad has one view, <b>Two models · 8 views</b>; Oman has <b>Two models · 8 views</b> (first) and <b>Two models · 8 views + row rule</b>. Sinjar-Mosul has six views, the same six as Aleppo in a different order: <b>Two models · 8 views</b> comes first and is selected when the map opens, followed by <b>Trial095 best · exclude nodata</b>, <b>Baseline · ResNet-34</b>, <b>One model · ResNet-50</b>, <b>One model · 8 views</b> and <b>Two models · ResNet-50 + ConvNeXt-T</b>. Selecting a model updates the heatmap, crop p_pos, sidebar ranking, crop title and filter spotlight together. The p_pos range resets to all crops; labeler and completion filters stay selected. A loading failure keeps the previous model. Each map starts with its first model in the list on reload and retains your model selection while the map is open.',
        'In Aleppo and Dezful the first view, <b>Trial095 best · exclude nodata</b>, was predicted from the updated imagery with nodata excluded during autocontrast. The five added views use the same crops and the same nodata-excluding contrast step on all three maps. The display Autocontrast toggle operates independently of these predictions.',
        'Mashhad and Oman show <b>HEXAGON KH-9</b> imagery, a different camera from the CORONA imagery of the other maps. Their scores come from the same two models as <b>Two models · 8 views</b> on the other maps. These models were trained on CORONA crops only and have never seen HEXAGON imagery, so the scores are not calibrated there; use them to decide where to look first. Only cells with at least 75% valid imagery are listed (Mashhad 459, Oman 1,319). In Oman, <b>+ row rule</b> is experimental: it rescales the same scores by a factor between 0.5 and 1, lowering crops whose detected shafts do not form straight rows. Its settings were fixed on labelled CORONA data, and in a first visual check it did not remove false alarms from the top-ranked Oman crops. Their imagery and scores come from the same encrypted image store as Erbil, Aleppo and Dezful (a separate, later release of it).',
        'Sinjar-Mosul shows <b>CORONA KH-4B</b> imagery (mission 1102-1025), the same kind of imagery as Erbil, Aleppo and Dezful. Film lettering, the logo and edge marks outside the picture were set to nodata and appear black. Only cells with at least 75% valid imagery are listed (2,696). No model was trained on this map: the five November 2026 views were trained on labelled crops from the train regions of Erbil, Aleppo and Dezful; <b>Trial095 best · exclude nodata</b> is the same checkpoint as on Aleppo and Dezful and was trained on Erbil only. There are no labels for this map, so its scores have not been checked against known qanats; use them to decide where to look first. This map\'s imagery and scores come from the same encrypted image store as the other maps (a separate, later release of it).',
        '<b>Prediction history</b> — changing Model leaves imagery, coordinates and saved labels unchanged. New marks record the active model score at their first save; existing marks keep their original score and build identifier. GeoJSON includes the active prediction view and the source metadata needed to interpret these identifiers.',
        '<b>Cell list</b> (left sidebar): all cells sorted by the model\'s shaft probability (p_pos), highest first. With completion controls, a green ✓ means finished and a blue shield check means approved. Otherwise, ✓ indicates saved marks. Hovering a row highlights the cell on the map.',
      ] },
      { t: 'h3', html: 'Filters' },
      { t: 'p', html: 'Click <b>Filters</b> above the cell list to expand it:' },
      { t: 'ul', items: [
        '<b>p_pos range</b> — a two-handle slider over the cells ranked by model score. The readout shows both the score values and the corresponding "top X%" of cells. Click Max p_pos or Min p_pos to enter an exact score between 0 and 1; press Enter or click away to apply, or Esc to cancel. Both score boundaries are inclusive. A range with no matching scores shows zero crops. Dragging the slider returns to selecting by rank.',
        '<b>Labeled by</b> — tick one or more labelers to keep only cells they have labeled. <b>(all users)</b> toggles everyone at once; <b>(unlabeled)</b> selects cells nobody has labeled yet and is exclusive with the name checkboxes.',
        '<b>Finished by</b> — when completion controls are available, filter by who currently marked a crop finished. Choose <b>(no restriction)</b>, <b>(anyone)</b>, specific names, or <b>(unfinished)</b>. A crop can be finished with no labels, and an approved crop still matches its original finisher.',
        '<b>Approved by</b> — filter by who currently approved a crop. Choose <b>(no restriction)</b>, <b>(anyone)</b>, specific names, or <b>(unapproved)</b>. Everyone can use this filter; approval actions require a superuser.',
      ] },
      { t: 'p', html: 'Names within one group match <b>any</b> selected person. Across groups, a crop must match <b>every</b> enabled group and the p_pos range. For example, Finished by <b>(anyone)</b> plus Approved by <b>(unapproved)</b> shows the review queue. Status filters use current attribution; earlier finish and approval actions remain in Status history.' },
      { t: 'p', html: 'Matching cells stay bright on the map while everything else dims (the <b>Filter mask</b> toggle hides that dimming if you want the full-color map back). The count next to the summary line tells you how many cells match. <b>reset</b> clears all filter restrictions.' },
    ],
  },
  {
    id: 'crop',
    title: '3. Labeling in the crop view',
    blocks: [
      { t: 'p', html: 'Open a cell to label it. Pick a draw mode in the toolbar:' },
      { t: 'ul', items: [
        '<b>Point</b> (shaft): click to place a dot.',
        '<b>Polyline</b> (channel): click each vertex; <b>double-click or Enter</b> finishes the line; <b>Esc</b> cancels an unfinished line.',
      ] },
      { t: 'p', html: 'Useful toggles: <b>Autocontrast</b> (stretch imagery contrast for display), <b>Original labels</b> (show/hide the original ground truth), and <b>User labels</b> (show/hide everyone\'s annotations, including your own). Each view has independent layer switches; Original-label and User-label switches keep their settings when you open another crop. Turn on User labels to draw or edit user labels; hiding labels preserves saved and unsaved work.' },
      { t: 'p', html: '<b>Autocontrast starts off when this browser has no saved preference.</b> Your on/off choice is remembered across crops, locations and page reloads at the same site address. It clips 1% at each end of the valid-pixel histogram, excludes the original nodata pixels, and keeps nodata black. This applies to every map, including edge crops. The original validity mask is preserved independently of image compression. Toggling Autocontrast changes display only: heatmap probabilities, model selection and saved annotations stay unchanged.' },
      { t: 'p', html: 'All crops cover <b>2048 × 2048 metres</b> on a <b>1024 × 1024 pixel</b>, 2 m/pixel grid. Cell IDs use UTM centre coordinates. JPEG previews keep that grid and the source imagery used for prediction; compression can introduce small pixel differences from the original model input. Mashhad, Oman and Sinjar-Mosul crops are lossless and identical to the model input. Downloaded labels retain their geographic coordinates.' },
      { t: 'p', html: 'Aleppo, Dezful, Mashhad, Oman and Sinjar-Mosul currently have <b>no original labels</b>. Original-label and alignment-review controls are unavailable there. This says nothing about whether a crop contains qanats. User labeling, completion and approval work normally.' },
      { t: 'p', html: 'Working with your own marks:' },
      { t: 'ul', items: [
        '<b>Select</b> one by clicking it, or <b>box-select</b> several with a left-drag.',
        '<b>Delete</b> (or <b>Backspace</b>) removes the selected marks.',
        '<b>Move</b>: select one or more labels, then drag any selected label. Multiple labels move together, keeping their relative positions and stopping together at the crop boundary. With a single polyline selected, grabbing a vertex moves that vertex; grabbing a segment moves the whole line. <b>Esc during a drag</b> restores the entire selection. Release the mouse to keep the move, then Save work. Use Undo last or Ctrl/Cmd+Z to undo the move before saving.',
        '<b>Undo last</b> (or <b>Ctrl/Cmd+Z</b>) reverses the most recent edit: adding points or polyline vertices, finishing/cancelling a polyline, moving labels, deleting labels, or Clear this crop. A group move or batch deletion is one undo step. Up to 100 steps are kept for the current crop. Saving (including a failed save attempt), refreshing, or leaving the crop clears this history; pending edits are still kept for save/retry. Undoing a finished polyline returns it to drawing mode. Undoing original-label edits requires Original labels and Edit originals. Undoing edits to other people\'s labels requires Edit others. <b>Clear this crop</b> removes all of your own labels and can be undone before saving.',
        'The blue <b>Save work</b> button uploads your changes and leaves the crop unfinished. Wait for the saved status to confirm synchronization. Until then, changes exist locally in your browser.',
      ] },
      { t: 'h3', html: 'Completion and approval' },
      { t: 'p', html: 'The following controls and recovery steps apply when crop completion is enabled for your site.' },
      { t: 'ul', items: [
        'Completion is shared by everyone working on the same location and project. After checking the entire crop, mark it finished when all qanats are labeled or no qanats are present. Another user cannot add a second finish while that status remains active. Saving labels alone does not give the crop a finished check.',
        'The green button reads <b>Save &amp; mark finished</b> when there are unsaved edits and <b>Mark finished</b> when there are none. Confirm saves any edits and marks completion together; <b>Cancel</b> or <b>Esc</b> keeps your edits and sends no save or completion request.',
        'In the completion confirmation, check <b>Don’t remind me again this session</b> and then <b>Mark finished</b> to skip further completion confirmations across crops and projects on this page. Refreshing or closing the page restores the reminder. Cancelling the confirmation keeps the reminder enabled.',
        'Finished and approved crops are read-only, including for superusers. You can still inspect imagery, select marks and read Status history. Use <b>Reopen crop</b> to resume editing your own finished work before approval; a superuser can reopen any finished or approved crop.',
        'Only superusers can <b>Approve</b> a finished crop, including one they finished themselves, or <b>Cancel approval</b>. Cancelling approval keeps the crop finished and read-only. Reopening an approved crop removes both approval and completion. A green ✓ means finished; a blue shield check means approved.',
        '<b>Status history</b> is available to everyone and records finishing, reopening, approval and cancellation with the user and time. Reopening an approved crop records both status removals. Earlier events remain available after a status changes.',
        'Shared data refreshes when you unlock, open a crop, or click <b>Refresh</b>. Other users may have changed a crop since you opened it. If its state cannot be confirmed, editing and completion stay disabled until a successful refresh.',
      ] },
      { t: 'h3', html: 'Saving and recovery' },
      { t: 'ul', items: [
        'Complete or cancel a one-vertex polyline before saving or marking finished. A line with at least two vertices is completed when you save.',
        'If a save result is uncertain, use <b>Retry save</b> and wait for confirmation before leaving the crop. A completion retry uses your original confirmation without asking again. After reloading the page, use the same name, project and passcode role, then open the original crop to recover the pending save.',
        'If a message says the pending save belongs to another role, sign in with that original normal or superuser role. An older pending save without a recorded role requires superuser recovery; ask the project organizer if you do not have that access.',
        '<b>Refresh</b> reloads shared marks and crop status together. If the crop has not changed, your local draft resumes. If someone changed it or a restore replaced it, the old draft is kept separately and can be saved with <b>Download local draft</b>; compare it with the current crop before reapplying edits.',
        'Keep the same browser and site address during recovery, and keep browser storage intact. If the tool reports that it cannot store a draft, keep the page open until you have saved or exported your work.',
      ] },
      { t: 'p', html: 'Getting around:' },
      { t: 'ul', items: [
        '<b>Right-drag or middle-drag</b> pans, <b>wheel</b> zooms.',
        'The translucent <b>edge arrows</b> (or the <b>arrow keys</b>) jump to the adjacent crop. An arrow only appears where a neighboring crop exists.',
        'Close with the <b>Close</b> button, by <b>clicking outside the panel</b>, or with <b>Esc</b>.',
        'Leaving a crop with unsaved edits offers <b>Save</b>, <b>Discard</b> or <b>Cancel</b>. Saving on exit uploads labels without marking the crop finished. An uncertain save must be resolved before leaving.',
      ] },
      { t: 'p', html: 'Hover any orange mark to see <b>who labeled it</b> (and, if a superuser later corrected it, "edited by …").' },
    ],
  },
  {
    id: 'download',
    title: '4. Downloading GeoJSON',
    blocks: [
      { t: 'p', html: '<b>Download GeoJSON</b> (top bar) opens a dialog with three independent choices:' },
      { t: 'ul', items: [
        '<b>Crops</b> — all crops, or only those matching your current Filters.',
        '<b>Marks by</b> — everyone, just you, or a chosen set of labelers.',
        '<b>Created</b> — any time, this session, or since a date you pick.',
      ] },
      { t: 'p', html: 'The dialog shows a live count of the marks your selection contains before you download. Two files are produced (shafts and channels) for the <b>current location only</b>, and filenames include the location and selection. Coordinates use Erbil EPSG:32638, Aleppo and Sinjar-Mosul EPSG:32637, Dezful EPSG:32639, or EPSG:32640 for both Mashhad and Oman. Each file records its CRS; combine locations only after reprojection.' },
    ],
  },
  {
    id: 'su',
    title: '5. Superuser tools',
    collapsible: true,   // collapsed by default in normal sessions, expanded for S.su
    blocks: [
      { t: 'note', html: 'These tools are available to sessions unlocked with the superuser passcode (any name works with it). Everyone else can read this section to understand review, corrections and restoration. Use your usual name so your actions keep the same attribution.' },
      { t: 'ul', items: [
        '<b>Review completed crops</b>: use Finished by <b>(anyone)</b> and Approved by <b>(unapproved)</b>, open a crop, inspect it, then <b>Approve</b> or <b>Reopen crop</b>. To correct marks in a finished or approved crop, reopen it first. <b>Cancel approval</b> leaves completion in place.',
        '<b>Edit others</b> (top-bar switch, off by default): while it is on (the bar turns amber), other people\'s marks in the crop view become selectable, deletable and movable, with the same gestures as your own. Corrections keep the original labeler\'s name on the mark; the record additionally notes that you edited it.',
        '<b>Edit originals</b> (crop toolbar, superusers only): turn on Original labels and Edit originals to move or delete the red shaft points. You can select an original point and read History without enabling editing. Box selection and group movement also work with user labels. User labels may be hidden while editing originals. Use Save work to share changes; Undo last reverses unsaved changes. The source GeoJSON remains unchanged.',
        '<b>Show deleted originals</b>: show deleted original points as dashed red circles with a cross on the image. Select the point you care about, then click the same <b>History…</b> button to inspect it or restore an earlier state. Deleted points can be selected for history; dragging or pressing Delete will not change them.',
        '<b>Snapshots</b> (top-bar button): save the complete current state of user labels for the <b>current location and project</b> as one snapshot, with an optional note. Each snapshot is identified by a short hash (like a git commit). A dim <b>≡ hash</b> badge means that snapshot\'s content is identical to an earlier one. <b>Restore…</b> returns that location and project to a snapshot\'s state — a safety snapshot of the current state is taken automatically first. Other locations and projects keep their data.',
        '<b>History…</b> (crop toolbar): select exactly one label on the image, then open its history. Original labels and saved user labels share this panel; a mixed or multiple selection disables it. Original history includes its imported position and saved moves, deletions and restorations. <b>Restore this state</b> on an original creates an undoable local edit; close History and use Save work to share it. For user labels, restoration writes the selected earlier version immediately, as before. Original corrections remain separate from user-label snapshots.',
      ] },
      { t: 'p', html: 'With completion controls enabled, restoring a snapshot reopens every finished or approved crop in the current location and project, including crops with no marks. Restoring a mark version reopens its affected crop. Previous completion and approval events remain in Status history; review restored work before marking it finished again.' },
    ],
  },
  {
    id: 'keys',
    title: '6. Keyboard & mouse reference',
    blocks: [
      { t: 'table',
        head: ['Where', 'Input', 'Action'],
        rows: [
          ['Overall view', 'drag (either button)', 'pan'],
          ['Overall view', 'wheel', 'zoom'],
          ['Overall view', 'click a cell', 'open its crop'],
          ['Crop view', 'click', 'add point / polyline vertex'],
          ['Crop view', 'double-click / Enter', 'finish polyline'],
          ['Crop view', 'left-drag', 'box-select your marks'],
          ['Crop view', 'press + drag a selected mark', 'move the selection together'],
          ['Crop view', 'Delete / Backspace', 'delete selected marks'],
          ['Crop view', 'right-drag / middle-drag', 'pan'],
          ['Crop view', 'wheel', 'zoom'],
          ['Crop view', 'arrow keys', 'jump to adjacent crop'],
          ['Crop view', 'Esc', 'cancel line/drag → clear selection → close'],
          ['Dialogs', 'Esc', 'close / cancel'],
        ] },
    ],
  },
  {
    id: 'faq',
    title: '7. FAQ',
    blocks: [
      { t: 'p', html: '<b>How do Project, Map and Model differ?</b> Project determines the available maps and annotation workspace. Map opens a map belonging to that project. Model chooses the prediction view; Erbil, Aleppo and Dezful list their earlier view(s) followed by the five November 2026 models; Mashhad has one view and Oman two; Sinjar-Mosul has six, starting with Two models · 8 views. Switching models keeps the same imagery and annotations.' },
      { t: 'p', html: '<b>Why does Autocontrast stay on in a new crop?</b> The tool remembers your last choice in this browser at this site address. Turn it off once to keep it off for subsequent crops. A fresh browser or cleared storage starts with it off.' },
      { t: 'p', html: '<b>Do black borders affect Autocontrast or the heatmap?</b> Display contrast excludes pixels marked nodata in the original imagery, even when JPEG compression slightly changes their brightness. Switching display contrast never reruns the model. Erbil\'s two earlier heatmaps retain their original preprocessing; the earlier Aleppo and Dezful heatmap, the five added views on Erbil, Aleppo and Dezful, the Mashhad and Oman views and all six Sinjar-Mosul views use exclude-nodata preprocessing. On Sinjar-Mosul the film lettering, logo and edge marks are nodata as well.' },
      { t: 'p', html: '<b>When do others see my labels?</b> After a save succeeds. Other users can open the crop or use Refresh to read the latest shared data. Save &amp; mark finished also saves labels when its confirmation is accepted and the operation succeeds.' },
      { t: 'p', html: '<b>Why can\'t I edit or delete someone else\'s mark?</b> Every mark belongs to the person who drew it. If you spot a mistake in someone else\'s work, tell the project organizer — a superuser can correct it without destroying the record of who labeled what.' },
      { t: 'p', html: '<b>I made a mistake — is it gone forever?</b> Saved changes have a history. A superuser can use History… or snapshots to restore earlier saved work. Unsaved edits are not part of that shared history.' },
      { t: 'p', html: '<b>My save failed.</b> Check the status message and your connection. Use Retry save when offered; otherwise follow the refresh or recovery instruction. Keep the page and browser storage intact until your work is confirmed saved. Download current draft exports the latest edits from the open crop, including edits that could not be backed up locally. Keep this page open until saving succeeds. The tool prioritizes draft and pending-save recovery over replaceable project caches. If browser storage is unavailable, download the current draft before closing the page.' },
      { t: 'p', html: '<b>Why does a labeled crop have no check?</b> With completion controls enabled, saved marks and completion are separate. A green check appears only after someone marks the whole crop finished; approval changes it to a blue shield check.' },
      { t: 'p', html: '<b>Why is this crop read-only?</b> It may be finished or approved, a save may still need confirmation, or shared status may be unavailable. Read the crop status message for the next step. Your own unapproved finish can be reopened; other users\' finishes and approved crops require a superuser.' },
      { t: 'p', html: '<b>Does zooming change my labels?</b> No. Mark symbols keep a constant on-screen size while you zoom; their locations on the ground stay the same.' },
    ],
  },
];

/** Is `section` expanded when the panel is (re)built? Non-collapsible sections
 *  are ALWAYS open; the collapsible one (§5 Superuser tools) opens only for a
 *  superuser session. Pure — `su` is the S.su flag, coerced to boolean. */
export function sectionOpenByDefault(section, su) {
  return section.collapsible ? !!su : true;
}

/** Default open/closed state for every section, in order: [{id, open}, …].
 *  app.js applies this when it renders the panel for a session role. */
export function sectionStates(sections, su) {
  return sections.map((s) => ({ id: s.id, open: sectionOpenByDefault(s, su) }));
}
