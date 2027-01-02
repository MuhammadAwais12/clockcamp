# TODO

Known issues and unfinished work, to fix later. Tick an item when it is done.

## Missing pages

These links open a 404 until the page is built:

- [ ] Workforce: `/people`, `/departments`, `/teams`, `/roles`
- [ ] Time management: `/time-tracking`, `/attendance`, `/timesheets`, `/leave`
- [ ] Monitoring: `/screenshots`, `/apps`, `/app-categories`
- [ ] Analytics: `/reports`, `/scheduled-reports`
- [ ] `/notifications` and `/billing`
- [ ] Accept invitation links: `/terms` and `/tracking-policy`
- [ ] Organization settings (`/settings`) opens, but only shows a title
- [ ] When the sidebar pages exist, remove `prefetch={false}` in `components/layout/sidebar.tsx`, and in the dashboard sections

## Owner dashboard

- [ ] The period and team filters can be selected, but the numbers don't change
- [ ] The design doesn't add up: 9 working right now but 5 online; bars total 679h but 742h 18m tracked
- [ ] Timers are fixed text and don't count up
- [ ] Everything in `components/modules/dashboard/data.ts` is placeholder data
- [ ] Phone layout is our own choice; there is no design for it

## Needs a design

- [ ] Account menu (top bar)
- [ ] Notifications menu (top bar bell), or decide that the bell opens `/notifications`
- [ ] Search results (top bar)
- [ ] Organization switcher menu (sidebar)
- [ ] Sidebar menu for the manager and employee roles; only the owner menu is built
- [ ] Phone version of the sidebar; the current slide-in menu is our own choice
- [ ] Sign up step 2

## Waiting for the backend

- [ ] Sign up, sign in, forgot password, reset password and accept invitation only check the fields
- [ ] "Continue with Google" does nothing
- [ ] Verify email: "Open the verification link" and "Resend the email" do nothing
- [ ] Sign up does not lead to Verify email
- [ ] Dashboard pages open without signing in

## Placeholder data to replace

- [ ] Signed-in user and unread count: `components/layout/navbar.tsx`
- [ ] Organization and seats: `components/layout/sidebar.tsx`
- [ ] Menu counts: `components/layout/nav-items.ts`
- [ ] Account emails and the invitation: the `reset-password`, `verify-email` and `accept-invitation` modules

## Cleanup

- [ ] `public/logo.svg` is redrawn from a screenshot; replace it with the original export
- [ ] `eslint-plugin-simple-import-sort` is no longer used; remove it, or turn the rules back on
