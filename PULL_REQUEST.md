# Pull Request: Add Comprehensive Testing Documentation

## Summary
This PR adds comprehensive curl testing commands to help developers test all API endpoints manually.

## Changes Made
- ✅ Added `curl-tests.md` with complete testing commands
- ✅ Includes all CRUD operations
- ✅ Covers filtering and priority features  
- ✅ Comprehensive validation testing
- ✅ Error case testing

## Files Added
- `curl-tests.md` - Complete curl command reference

## Testing
The curl commands have been tested and cover:
- Basic CRUD operations
- Filtering by completion status
- Priority-based filtering
- Input validation scenarios
- Error handling cases

## Benefits
- Easier manual testing for developers
- Complete API endpoint coverage
- Clear examples for each feature
- Validation testing included

## Checklist
- [x] All endpoints documented
- [x] Validation tests included
- [x] Error cases covered
- [x] Commands tested locally
- [x] Documentation is clear

## How to Test
1. Start server: `node app.js`
2. Copy commands from `curl-tests.md`
3. Run in terminal to test endpoints

Ready for review and merge!