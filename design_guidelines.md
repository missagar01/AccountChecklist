# CA & Compliance Management System - Design Guidelines

## Design Approach
**System-Based Approach** drawing from Linear's task management clarity, Notion's information hierarchy, and modern SaaS dashboards (Asana, Monday.com). This is a professional productivity tool requiring efficiency, scannable information density, and consistent patterns.

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 for consistent rhythm
- Component padding: p-4, p-6
- Section spacing: space-y-6, space-y-8
- Card gaps: gap-4, gap-6
- Margins: m-2, m-4

**Application Structure**:
- Fixed sidebar navigation (w-64) with module grouping
- Top header bar (h-16) with search, notifications, user profile
- Main content area with max-w-7xl container
- Two-panel layouts for detail views (master-detail pattern)

## Typography

**Font Family**: Inter or System UI fonts via Google Fonts
- Headings: font-semibold to font-bold
- Body: font-normal (400)
- Labels/Metadata: font-medium (500)

**Hierarchy**:
- Page titles: text-2xl or text-3xl
- Section headers: text-xl
- Card titles: text-lg
- Body text: text-base
- Metadata/labels: text-sm
- Timestamps/auxiliary: text-xs

## Component Library

### Navigation
- Vertical sidebar with collapsible module sections
- Icon + label navigation items with active state highlighting
- Breadcrumb navigation for deep hierarchies
- Quick command palette (⌘K trigger)

### Dashboard Cards
- Metric cards in 4-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Large number display with trend indicators
- Mini charts (sparklines) for visual context
- Status distribution pie/donut charts

### Data Tables
- Sortable column headers with icons
- Row hover states for interactivity
- Inline status badges (pill-shaped, rounded-full px-3 py-1)
- Action buttons in right column (icon-only or icon+text)
- Pagination controls at bottom
- Sticky headers for long tables

### Status Indicators
Use emoji-based visual system as specified:
- 🟩 Completed (green badge)
- 🟨 Pending/In Progress (yellow badge)
- 🟥 Overdue (red badge)
- 🔵 Waiting for Client (blue badge)
- Status badges: inline-flex items-center with icons

### Task Cards
- Compact card layout with clear hierarchy
- Client name + task type as header
- Due date prominently displayed
- Assignee avatar/name
- Progress indicators where applicable
- Quick action buttons (Update Status, View Details)

### Forms & Inputs
- Clear label positioning (above inputs)
- Helper text below inputs for guidance
- Grouped related fields with borders or backgrounds
- Date pickers for due dates
- Dropdown selects for status/assignment
- Multi-step forms for audit workflows

### Modal Dialogs
- Medium-sized modals (max-w-2xl) for task details
- Large modals (max-w-4xl) for audit workflow views
- Slide-over panels for document previews
- Confirmation dialogs for critical actions

### Calendar View
- Month/week/day toggle views
- Task blocks with truncated text
- Due date highlights
- Click to view task details
- Today indicator

### Audit Workflow
- Horizontal stepper/progress indicator showing 5 phases
- Phase cards with task lists underneath
- Drag-drop between phases (visual indication)
- Phase completion percentage

### Document Locker
- Grid of document cards (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- Document type icons
- Expiry warnings for time-sensitive documents
- Upload/download/preview actions

## Layout Patterns

**Dashboard**: 
- Top metrics row (4 KPI cards)
- Middle section (2-column: task summary table + workload chart)
- Bottom section (recent activity feed + compliance status per client)

**Module Views**:
- Filter bar at top (client selector, date range, status filters)
- Main content area with table or card grid
- Right sidebar for quick filters/stats (collapsible on mobile)

**Detail Views**:
- Left content panel (2/3 width) with full details
- Right activity panel (1/3 width) with timeline/comments
- Action buttons in top-right corner

## Responsive Behavior
- Desktop (lg): Full sidebar + multi-column layouts
- Tablet (md): Collapsible sidebar, 2-column grids
- Mobile: Hidden sidebar (hamburger menu), single column, bottom navigation for key actions

## Accessibility
- Keyboard navigation for all interactive elements
- Focus indicators on all focusable items
- ARIA labels for icon-only buttons
- Semantic HTML structure
- Skip navigation links

## Images
**No hero images needed** - this is a utility application. Use icons throughout from Heroicons or Lucide Icons via CDN for:
- Module navigation (Folder, Calendar, Document, Bell icons)
- Status indicators (CheckCircle, Clock, AlertCircle)
- Action buttons (Edit, Trash, Download, Upload)

## Animation
Minimal, performance-focused animations only:
- Smooth sidebar collapse/expand
- Fade-in for modals/dialogs
- Subtle hover states on interactive elements
- NO scroll animations, parallax, or decorative motion