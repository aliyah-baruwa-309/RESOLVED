ARCHITECHTURAL LAYERS AND STEPS FOR RESOLVED;

QUESTION 1- ARCHITECTURAL LAYERS AND STEPS

  DECISION: Three-Tier Architecture

RESOLVED will make use of a three-tier architecture because this separates the application into three layers: Frontend, Backend and the Data Base. Each layer performs a specific responsibility but also aligns with the others to ensure the application works effectively.
  This decision is most suitable for resolved because it will serve the three categories of users: students, artisans and hostel administrators.

  THE THREE LAYERS:
1. FRONTEND: this is the part that the users interact with. It provides a platform for the students to login, register, submit complaints and track their complaint status. It allows the artisans to view and be allotted a complaint to take care of. Finally, allows the hostel administrators to view complaints and monitor maintenance activities.

2. BACKEND: this layer takes care of information processing and how the application works. 
    It is responsible for;
i. Authentication of users when they login.
ii. Identifying the identity of the users e.g student, artisan, hall administrator.
iii. Ensuring each user can only access features needed for their roles.
iv. Processing complaints made by the students.
v. Ensuring allocation of artisans to complaints in their area of expertise.
vi. Allowing artisans to update complain statuses.
vii. Allowing administrators to monitor pending complaints. 

3. Data Base: this layer is responsible for storing, retrieving and managing information entered on the application.
    It will store and manage;
i. Registration and login information.
ii. Artisan details and area of experience.
iii. Maintenance complaints made by students.
iv. Hostel names and room numbers
v. Complaint statuses.


QUESTION 2-COMPONENTS OF THE BACKEND;
   
   The backend will comprise of the following;
1. AUTHENTICATION and AUTHORIZATION: this component manages user registration, login and access control.
   FUNCTIONS
i. Register students, artisans and administrators
ii. Authenticate users using their email addresses and passwords.
iii. Assign roles to users.
iv. Prevents users from accessing features outside their assigned roles.
v. Protects user's login details.
  
2. USER MANAGEMENT: this component manages the different categories of users on the platform.
   FUNCTIONS
i. Manage student accounts.
ii. Manage artisan accounts.
iii. Manage administrators accounts.
iv. Records user profile information.
v. Registers artisans area of expertise.

3. COMPLAINT MANAGEMENT: this component is one of the most important. It manages all hostel maintenance complaints, complaint status and tracking.
   FUNCTIONS
i. Receive and process maintenance complaints.
ii. Stores complaints.
iii. Records hostel name and room numbers. 
iv. Makes complaints accessible to authorized users only.
v. Assigns every complaint a status.
vi. Makes sure complaint statuses are updated and visible on students' dashboards.

4. ARTISAN MANAGEMENT: this component manages the artisans responsible for specific maintenance issues.
   FUNCTIONS
i. Allows artisans to view available complaints assigned to them.
ii. Allocates complaints to artisans based on their level of expertise.
iii. Allows artisans to update complaint statuses.

5. ADMINISTRATOR MANAGEMENT: this component enables administration to be able to monitor complaints.
   FUNCTIONS
i. Grants access to all submitted complaints.
ii. Monitor pending and resolved maintenance issues.
iii. Supervise and monitor maintenance activities.


 QUESTION 3-REASONS FOR CHOOSING THESE TECHNOLOGIES;

1. React.js[FRONTEND]
     It is an open source java script library used for building user interfaces, particularly interactive web applications. It allows developers create reusable components that make up different sections of an application.
It will help to:
i. Create user dashboards.
ii. Complaint submission.
iii. Complaint tracking.
iv. Artisan interface.
v. Administration dashboard.

2. Node.js and Express.js[BACKEND]
      Node.js is an open source, cross-platform java script runtime environment that allows developers to run javascript code outside a web browser. It enables developers to build the backend of web applications using java script.

      Express.js is a web application framework built on node.js. It simplifies the development of backend applications.
They will handle:
i. User authentication.
ii. Complaint submissions.
iii. Complaint status updates.
iv. User role verification.
v. Communication with the database. 

3. PostgreSQL[DATABASE]
     This is a relational database management system(RDBMS) that stores information in structured tables and allows relationships between different records.
 The database will contain:
i. The users name, email address, password and roles.
ii. Student details, hostel names and room numbers.
iii. Artisans details.
iv. Complaint description, status, location and submission date.
     





 
  
