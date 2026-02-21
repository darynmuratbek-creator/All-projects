const students = [
  { name: "Arjun Sharma", age: 19, city: "Delhi", university: "Delhi University", course: "Computer Science" },
  { name: "Ravi Patel", age: 21, city: "Mumbai", university: "Mumbai University", course: "Mechanical Engineering" },
  { name: "Rahul Verma", age: 20, city: "Bangalore", university: "Bangalore University", course: "Information Technology" },
  { name: "Amit Singh", age: 22, city: "Pune", university: "Savitribai Phule Pune University", course: "Business Administration" },
  { name: "Vikram Reddy", age: 23, city: "Hyderabad", university: "Osmania University", course: "Civil Engineering" },
  { name: "Rohan Gupta", age: 18, city: "Chennai", university: "University of Madras", course: "Physics" },
  { name: "Sanjay Kumar", age: 24, city: "Kolkata", university: "University of Calcutta", course: "Mathematics" },
  { name: "Deepak Yadav", age: 19, city: "Ahmedabad", university: "Gujarat University", course: "Economics" },
  { name: "Nikhil Jain", age: 20, city: "Jaipur", university: "University of Rajasthan", course: "Law" },
  { name: "Manish Mehta", age: 21, city: "Lucknow", university: "Lucknow University", course: "Commerce" },

  { name: "Karan Malhotra", age: 22, city: "Delhi", university: "Jamia Millia Islamia", course: "Political Science" },
  { name: "Aditya Nair", age: 23, city: "Mumbai", university: "NMIMS University", course: "Finance" },
  { name: "Harsh Vardhan", age: 20, city: "Bangalore", university: "Christ University", course: "Psychology" },
  { name: "Akash Mishra", age: 19, city: "Pune", university: "MIT World Peace University", course: "AI & Data Science" },
  { name: "Vishal Kapoor", age: 21, city: "Hyderabad", university: "University of Hyderabad", course: "Biotechnology" },
  { name: "Sachin Roy", age: 18, city: "Chennai", university: "Anna University", course: "Electrical Engineering" },
  { name: "Tarun Das", age: 22, city: "Kolkata", university: "Jadavpur University", course: "Architecture" },
  { name: "Yash Thakur", age: 20, city: "Ahmedabad", university: "Nirma University", course: "Chemical Engineering" },
  { name: "Prem Chauhan", age: 24, city: "Jaipur", university: "Manipal University Jaipur", course: "Hospitality Management" },
  { name: "Dev Arora", age: 19, city: "Lucknow", university: "Amity University Lucknow", course: "Journalism" },

  { name: "Ramesh Iyer", age: 21, city: "Delhi", university: "IIT Delhi", course: "Engineering Physics" },
  { name: "Suraj Pillai", age: 23, city: "Mumbai", university: "IIT Bombay", course: "Computer Engineering" },
  { name: "Abhishek Das", age: 20, city: "Bangalore", university: "IISc Bangalore", course: "Research Sciences" },
  { name: "Mohit Sinha", age: 22, city: "Pune", university: "COEP Technological University", course: "Robotics" },
  { name: "Raj Malviya", age: 18, city: "Hyderabad", university: "BITS Pilani Hyderabad", course: "Electronics" },
  { name: "Gaurav Bansal", age: 19, city: "Chennai", university: "SRM University", course: "Cyber Security" },
  { name: "Bhavesh Shah", age: 21, city: "Kolkata", university: "IEM Kolkata", course: "Software Engineering" },
  { name: "Pankaj Tiwari", age: 24, city: "Ahmedabad", university: "CEPT University", course: "Urban Planning" },
  { name: "Dinesh Rathi", age: 20, city: "Jaipur", university: "JECRC University", course: "Data Analytics" },
  { name: "Mahesh Nanda", age: 23, city: "Lucknow", university: "Integral University", course: "Pharmacy" },

  { name: "Shivam Yogi", age: 19, city: "Delhi", university: "Shiv Nadar University", course: "Design" },
  { name: "Kishore Menon", age: 22, city: "Mumbai", university: "TISS Mumbai", course: "Social Work" },
  { name: "Sameer Khan", age: 21, city: "Bangalore", university: "RV University", course: "Game Development" },
  { name: "Arvind Rao", age: 18, city: "Pune", university: "Symbiosis University", course: "Marketing" },
  { name: "Mukesh Rawat", age: 20, city: "Hyderabad", university: "Mahindra University", course: "Automobile Engineering" },
  { name: "Jatin Oberoi", age: 23, city: "Chennai", university: "VIT Chennai", course: "Cloud Computing" },
  { name: "Raghav Sood", age: 24, city: "Kolkata", university: "Techno India University", course: "AI Engineering" },
  { name: "Varun Bhatia", age: 19, city: "Ahmedabad", university: "Silver Oak University", course: "Business Analytics" },
  { name: "Anil Deshmukh", age: 22, city: "Jaipur", university: "Poornima University", course: "Interior Design" },
  { name: "Ashok Kulkarni", age: 21, city: "Lucknow", university: "BBD University", course: "Mass Communication" },

  { name: "Rohit Chawla", age: 20, city: "Delhi", university: "IGNOU", course: "Public Administration" },
  { name: "Ajay Verghese", age: 18, city: "Mumbai", university: "Somaiya University", course: "Statistics" },
  { name: "Siddharth Bose", age: 23, city: "Bangalore", university: "Presidency University", course: "Econometrics" },
  { name: "Krishna Naidu", age: 21, city: "Pune", university: "FLAME University", course: "Liberal Arts" },
  { name: "Leon D'Souza", age: 22, city: "Hyderabad", university: "ICFAI University", course: "Law" },
  { name: "Naveen Joshi", age: 19, city: "Chennai", university: "Hindustan University", course: "Aeronautical Engineering" },
  { name: "Tarun Arvind", age: 24, city: "Kolkata", university: "Brainware University", course: "Multimedia" },
  { name: "Yogesh Parmar", age: 20, city: "Ahmedabad", university: "GLS University", course: "Finance" },
  { name: "Devendra Pal", age: 21, city: "Jaipur", university: "Apex University", course: "Computer Applications" },
  { name: "Rajat Kapoor", age: 22, city: "Lucknow", university: "SRMU Lucknow", course: "Digital Marketing" }
];

// ELEMENTS
const cards = document.getElementById("cards");
const count = document.getElementById("count");
const search = document.getElementById("search");
const cityFilter = document.getElementById("cityFilter");
const universityFilter = document.getElementById("universityFilter");
const courseFilter = document.getElementById("courseFilter");
const ageFilter = document.getElementById("ageFilter");
const sortSelect = document.getElementById("sort");

// UNIQUE VALUES
function fillFilters() {
  const cities = [...new Set(students.map(s => s.city))];
  const universities = [...new Set(students.map(s => s.university))];
  const courses = [...new Set(students.map(s => s.course))];

  cities.forEach(c => cityFilter.innerHTML += `<option value="${c}">${c}</option>`);
  universities.forEach(u => universityFilter.innerHTML += `<option value="${u}">${u}</option>`);
  courses.forEach(c => courseFilter.innerHTML += `<option value="${c}">${c}</option>`);
}

// DISPLAY
function display(data) {
  cards.innerHTML = "";
  count.textContent = `Total Students: ${data.length}`;

  data.forEach(student => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${student.name}</h3>
      <div class="badge">Age: ${student.age}</div>
      <div class="badge">${student.city}</div>
      <div class="badge">${student.university}</div>
      <div class="badge">${student.course}</div>
    `;

    card.addEventListener("click", () => {
      navigator.clipboard.writeText(
        `${student.name}, ${student.age}, ${student.city}, ${student.university}, ${student.course}`
      );

      const msg = document.createElement("div");
      msg.className = "copied";
      msg.textContent = "Copied!";
      card.appendChild(msg);

      setTimeout(() => msg.remove(), 1500);
    });

    cards.appendChild(card);
  });
}

// FILTER LOGIC
function filterStudents() {
  let filtered = [...students];

  if (search.value)
    filtered = filtered.filter(s =>
      s.name.toLowerCase().includes(search.value.toLowerCase())
    );

  if (cityFilter.value)
    filtered = filtered.filter(s => s.city === cityFilter.value);

  if (universityFilter.value)
    filtered = filtered.filter(s => s.university === universityFilter.value);

  if (courseFilter.value)
    filtered = filtered.filter(s => s.course === courseFilter.value);

  if (ageFilter.value === "18-20")
    filtered = filtered.filter(s => s.age >= 18 && s.age <= 20);

  if (ageFilter.value === "21-23")
    filtered = filtered.filter(s => s.age >= 21 && s.age <= 23);

  if (ageFilter.value === "24+")
    filtered = filtered.filter(s => s.age >= 24);

  if (sortSelect.value === "name")
    filtered.sort((a,b) => a.name.localeCompare(b.name));

  if (sortSelect.value === "age")
    filtered.sort((a,b) => a.age - b.age);

  if (sortSelect.value === "city")
    filtered.sort((a,b) => a.city.localeCompare(b.city));

  display(filtered);
}

// EVENTS
search.addEventListener("input", filterStudents);
cityFilter.addEventListener("change", filterStudents);
universityFilter.addEventListener("change", filterStudents);
courseFilter.addEventListener("change", filterStudents);
ageFilter.addEventListener("change", filterStudents);
sortSelect.addEventListener("change", filterStudents);

// INIT
fillFilters();
display(students);