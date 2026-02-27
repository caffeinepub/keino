# Specification

## Summary
**Goal:** Update all currency displays in the Keino frontend to use Indian Rupees (₹) instead of the current currency symbol.

**Planned changes:**
- Update the currency formatting utility in `frontend/src/lib/utils.ts` to use INR/₹ locale formatting
- Display ₹ symbol for all monetary values in the Pickles Sales table
- Display ₹ symbol for amount invested and return/profit fields in the Investments table
- Display ₹ symbol for unit price and total columns in the Customer Orders table
- Display ₹ symbol for all product prices in the Products table
- Display ₹ symbol for all three stat cards in the Summary Dashboard (total sales revenue, total investment, total returns/profit)

**User-visible outcome:** All monetary values across the application will display with the ₹ symbol instead of any other currency symbol.
