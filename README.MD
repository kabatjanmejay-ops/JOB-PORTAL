Internship & Job Portal BackendA RESTful backend API built with Node.js, Express, and MongoDB that simulates a startup internship and job portal with multi-role authentication, job moderation, student profile management, and an end-to-end application workflow.FeaturesAuthentication & Token Management: JWT access tokens (15m), HTTP-only refresh token cookies (1d), password hashing with bcryptjs, and payload validation with Joi.Role-Based Access Control (RBAC): Supports student, recruiter, and admin roles with dedicated authorization middleware.Student Profiles: Students create and update academic profiles (CGPA, degree, skills, preferred field) required before applying to jobs.Job & Internship Moderation: Recruiters post listings (defaulting to pending); Admins review and approved or rejected listings before students can view or apply.Application & Shortlisting Flow: Students apply to approved listings (with duplicate application prevention) and track status; Recruiters view applicants for their own jobs and mark candidates as shortlisted or rejected.Tech StackRuntime & Framework: Node.js, Express.jsDatabase & ODM: MongoDB, MongooseSecurity & Auth: jsonwebtoken, bcryptjs, cookie-parserValidation: joiProcess Management: PM2 (ecosystem.config.js)Project Structure├── controller/
│   ├── application.js
│   ├── auth.js
│   ├── jobs.js
│   └── profile.js
├── models/
│   ├── application.js
│   ├── job.js
│   ├── profile.js
│   └── user.js
├── router/
│   └── route.js
├── validation/
│   └── validate.js
├── app.js
├── ecosystem.config.js
└── package.json
Getting Started1. Clone the repositorygit clone https://github.com/kabatjanmejay-ops/JOB-PORTAL.git
cd JOB-PORTAL
2. Install dependenciesnpm install
3. Configure environment variablesCreate a .env file in the root directory:PORT=3005
DB_URL=mongodb+srv://kabatjanmejay:Janmejay%40123@janmejay.czgaigk.mongodb.net/
tokensecret=your_access_token_secret
refreshsecret=your_refresh_token_secret
4. Start the serverDevelopment:node app.js
Production (PM2):pm2 start ecosystem.config.js --env production
API ReferenceInclude the JWT access token from /api/auth/login in the Authorization header for protected routes:Authorization: Bearer <your_access_token>
AuthenticationMethodEndpointAccessDescriptionPOST/api/auth/registerPublicRegister a new userPOST/api/auth/loginPublicAuthenticate user, return access token, and set refresh cookieGET/api/refreshCookieIssue a new access token using the HTTP-only refresh cookieGET/api/logoutAuthenticatedClear refresh token in database and browser cookieStudent ProfileMethodEndpointAccessDescriptionPOST/api/profileStudentCreate or update student profileGET/api/profileStudentRetrieve logged-in student's profileJobs & InternshipsMethodEndpointAccessDescriptionPOST/api/jobsRecruiterPost a new listing (starts with status: "pending")GET/api/jobsAuthenticatedStudents see approved jobs; Recruiters see their own; Admin sees allPATCH/api/jobs/:id/moderateAdminModerate a listing ({ "status": "approved" } or { "status": "rejected" })ApplicationsMethodEndpointAccessDescriptionPOST/api/jobs/:id/applyStudentApply to an approved job (requires an existing profile)GET/api/applicationsAuthenticatedRole-scoped list of applications with populated student and job infoPATCH/api/applications/:id/statusRecruiterUpdate candidate status ({ "status": "shortlisted" } or { "status": "rejected" })PM2 Management Commandspm2 start ecosystem.config.js --env production
pm2 status
pm2 logs job-portal-backend
pm2 reload job-portal-backend
pm2 stop job-portal-backend