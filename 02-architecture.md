MEMBER TWO ASSIGNMENT 

1) State the shape-of-system decision and the reason.

For our group assignment, we chose the three-tier client-server architecture for RESOLVED. 
We chose to use this architecture for RESOLVED because this architecture separates the application into three main layers, known as:
a) Presentation Layer (Frontend), which involves the Student, Artisan, and Administrator interfaces.
b) Application Layer (Backend),  which involves the authentication of the students and artisans, the role permissions, the complaint submission by the student, 
the assignment and the status management which shows how the problem is being managed and resolved. 
c) Data Layer (Database), which shows the user records, complaints, artisan details and the status history of the complaints made by the students so far. 

We chose this architecture model because it allows students to interact with the frontend to submit a maintenance complaint; the backend then receives the request, checks the user's permissions, processes the complaint, and stores it in the database. The artisan accesses the complaint and updates its status through the backend; then the student sees the updated status on their dashboard.
This architecture also improves security, maintainability, scalability (so the system can accommodate more students, artisans, and administrators), centralization, and reliability. 

2) Give the database decision and how you plan to host it.

For our group work, we chose to use PostgreSQL, which is a relational database management system (RDBMS).

A relational database is suitable because RESOLVED deals with different types of information that have relationships with one another. For example, student, artisan, and administrator accounts are information stored about users; which relate to complaint descriptions, categories, and locations, which are information stored about complaints.
We also chose PostgreSQL because it ensures data integrity, ensuring that records maintain consistency; it ensures security; it supports backend mechanisms and can also accommodate an increasing number of users and complaints.

How we plan to host it:

We chose to use Supabase because it provides hosted PostgreSQL without requiring us to maintain our own database server. It also offers authentication services while providing storage capabilities for files and images. It can also support access control through Row level security (RLS). It also removes the need to purchase and maintain a physical server or configure our own database infrastructure. 

3) Decide what to buy and what to build.

For our group work, we chose the hybrid "Buy vs Build" approach. 
This means we develop the features that make RESOLVED unique while using existing services for infrastructure and common technical functionality. 
We are to build the following components: 
Student dashboard, Artisan dashboard, Administrator dashboard, Complaint submission, Complaint tracking and Complaint assignment 
We are to buy the following components: 
Database infrastructure, Authentication, Image storage and Notifications. 

Our development team will be responsible for designing and developing the user interfaces, implementing the complaint submission process, developing the complaint tracking system, creating dashboards for the three user categories, implementing the artisan complaint management workflow, and implementing the administrative monitoring functionality.

And we will rely on existing services for database hosting through Supabase, authentication infrastructure through Supabase Auth, and file storage through Supabase Storage

This reduces development time and allows us to concentrate on the actual problem RESOLVED is designed to solve. 



