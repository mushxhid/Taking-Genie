# FILE: tools/generate_sample_data.py
# PURPOSE: Creates SAMPLE (fake but realistic) university data as JSON files:
#          students, teachers, courses, timetable, attendance, marks, fees ...
#          The frontend reads these files as its "database".
#          Later the backend will use the same data to fill the real database.
# HOW TO RUN (from the project folder):  python tools/generate_sample_data.py

import json
import os
import random
from datetime import date, timedelta

# Same seed = same data every time we run this script.
random.seed(2026)

TOOLS_FOLDER = os.path.dirname(os.path.abspath(__file__))
OUTPUT_FOLDER = os.path.join(TOOLS_FOLDER, "..", "frontend-only-demo", "src", "data")

# ---------------------------------------------------------------------------
# 1. Basic settings of our sample college
# ---------------------------------------------------------------------------
ACTIVE_SEMESTERS = [1, 3, 5, 7]          # Fall 2026 has odd semesters running
STUDENTS_PER_CLASS = 30
SEMESTER_START = date(2026, 9, 7)
LAST_CLASS_DAY = date(2026, 12, 11)
MID_TERM_WEEK_START = date(2026, 10, 26)  # no classes in mid term week
MID_TERM_WEEK_END = date(2026, 10, 30)
HOLIDAYS = [date(2026, 11, 9)]            # Iqbal Day

DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
TIME_SLOTS = [
    ["08:30", "10:00"],
    ["10:00", "11:30"],
    ["11:30", "13:00"],
    ["13:30", "15:00"],
]

# ---------------------------------------------------------------------------
# 2. Teachers: [id, name, gender, designation, qualification]
# ---------------------------------------------------------------------------
TEACHERS = [
    ["T01", "Dr. Imran Haider", "Male", "Professor & HOD", "PhD Computer Science"],
    ["T02", "Mr. Ali Raza", "Male", "Assistant Professor", "MS Computer Science"],
    ["T03", "Ms. Sadia Rehman", "Female", "Lecturer", "MS Computer Science"],
    ["T04", "Mr. Usman Tariq", "Male", "Lecturer", "MS Software Engineering"],
    ["T05", "Dr. Nadia Farooq", "Female", "Assistant Professor", "PhD Data Science"],
    ["T06", "Ms. Hina Javed", "Female", "Lecturer", "MS Information Technology"],
    ["T07", "Mr. Kamran Shahid", "Male", "Lecturer", "MSc Computer Science"],
    ["T08", "Ms. Rabia Saleem", "Female", "Lecturer", "MS Information Security"],
    ["T09", "Mr. Faisal Mehmood", "Male", "Assistant Professor", "MS Software Engineering"],
    ["T10", "Ms. Ammara Iqbal", "Female", "Lecturer", "MS Computer Networks"],
    ["T11", "Mr. Waqas Ahmed", "Male", "Lecturer", "MS Computer Science"],
    ["T12", "Ms. Saima Akhtar", "Female", "Lecturer", "MBA"],
    ["T13", "Mr. Adnan Malik", "Male", "Lecturer", "MS Electrical Engineering"],
    ["T14", "Ms. Farah Naz", "Female", "Lecturer", "MA English"],
    ["T15", "Mr. Zubair Hussain", "Male", "Lecturer", "MSc Mathematics"],
    ["T16", "Ms. Uzma Qureshi", "Female", "Lecturer", "MA Islamic Studies"],
]

# ---------------------------------------------------------------------------
# 3. Courses of BS Information Technology (8 semesters)
#    [code, title, short name, semester, credit hours, has lab, teacher id]
#    Teacher id is given only for courses running this semester.
# ---------------------------------------------------------------------------
COURSES = [
    ["IT-101", "Introduction to ICT", "ICT", 1, 3, False, "T07"],
    ["IT-102", "Programming Fundamentals", "PF", 1, 4, True, "T02"],
    ["MT-101", "Calculus & Analytical Geometry", "Calculus", 1, 3, False, "T15"],
    ["EN-101", "Functional English", "English", 1, 3, False, "T14"],
    ["IS-101", "Islamic Studies", "Islamiat", 1, 2, False, "T16"],
    ["PH-101", "Applied Physics", "Physics", 1, 3, False, "T13"],

    ["IT-111", "Object Oriented Programming", "OOP", 2, 4, True, None],
    ["IT-112", "Discrete Structures", "Discrete", 2, 3, False, None],
    ["MT-111", "Linear Algebra", "Linear Algebra", 2, 3, False, None],
    ["EN-111", "Communication & Presentation Skills", "CPS", 2, 3, False, None],
    ["PK-111", "Pakistan Studies", "Pak Studies", 2, 2, False, None],
    ["IT-113", "Digital Logic Design", "DLD", 2, 3, False, None],

    ["IT-201", "Data Structures & Algorithms", "DSA", 3, 4, True, "T02"],
    ["IT-202", "Database Systems", "Database", 3, 4, True, "T05"],
    ["IT-203", "Computer Organization & Assembly Language", "COAL", 3, 3, False, "T13"],
    ["MT-201", "Probability & Statistics", "Stats", 3, 3, False, "T15"],
    ["EN-201", "Technical & Business Writing", "TBW", 3, 3, False, "T14"],
    ["IT-204", "Software Engineering", "SE", 3, 3, False, "T09"],

    ["IT-211", "Operating Systems", "OS", 4, 4, True, None],
    ["IT-212", "Computer Networks", "Networks", 4, 4, True, None],
    ["IT-213", "Web Technologies", "Web Tech", 4, 3, False, None],
    ["IT-214", "Human Computer Interaction", "HCI", 4, 3, False, None],
    ["IT-215", "Information Systems", "Info Systems", 4, 3, False, None],
    ["MT-211", "Numerical Computing", "Numerical", 4, 3, False, None],

    ["IT-301", "Web Engineering", "Web", 5, 4, True, "T04"],
    ["IT-302", "Artificial Intelligence", "AI", 5, 3, False, "T01"],
    ["IT-303", "Mobile Application Development", "MAD", 5, 4, True, "T11"],
    ["IT-304", "Information Security", "InfoSec", 5, 3, False, "T08"],
    ["IT-305", "System Analysis & Design", "SAD", 5, 3, False, "T09"],
    ["MG-301", "Entrepreneurship", "Entrepreneurship", 5, 3, False, "T12"],

    ["IT-311", "Machine Learning", "ML", 6, 3, False, None],
    ["IT-312", "Software Project Management", "SPM", 6, 3, False, None],
    ["IT-313", "Network Administration", "Net Admin", 6, 3, False, None],
    ["IT-314", "Professional Practices", "PP", 6, 3, False, None],
    ["IT-315", "Big Data Analytics", "Big Data", 6, 3, False, None],
    ["IT-316", "Internet of Things", "IoT", 6, 3, False, None],

    ["IT-401", "Final Year Project - I", "FYP", 7, 3, False, "T01"],
    ["IT-402", "Data Science", "Data Science", 7, 3, False, "T05"],
    ["IT-403", "Cyber Security", "Cyber", 7, 3, False, "T08"],
    ["IT-404", "Parallel & Distributed Computing", "PDC", 7, 3, False, "T03"],
    ["IT-405", "IT Infrastructure", "ITI", 7, 3, False, "T10"],
    ["IT-406", "Cloud Computing", "Cloud", 7, 3, False, "T06"],

    ["IT-411", "Final Year Project - II", "FYP 2", 8, 3, False, None],
    ["IT-412", "E-Commerce", "E-Commerce", 8, 3, False, None],
    ["IT-413", "Blockchain Fundamentals", "Blockchain", 8, 3, False, None],
    ["IT-414", "DevOps", "DevOps", 8, 3, False, None],
    ["IT-415", "Business Process Management", "BPM", 8, 3, False, None],
    ["IT-416", "Computer Ethics", "Ethics", 8, 2, False, None],
]

# [id, name, type, capacity]
ROOMS = [
    ["R101", "Room 101", "Classroom", 40],
    ["R102", "Room 102", "Classroom", 40],
    ["R103", "Room 103", "Classroom", 40],
    ["R104", "Room 104", "Classroom", 40],
    ["R201", "Room 201", "Classroom", 40],
    ["L1", "Computer Lab 1", "Lab", 35],
    ["L2", "Computer Lab 2", "Lab", 35],
    ["SH", "Seminar Hall", "Hall", 120],
    ["MR", "Meeting Room", "Meeting Room", 12],
]

# Each class has its own "home" classroom.
HOME_ROOM = {1: "R101", 3: "R102", 5: "R103", 7: "R104"}
# The year in which each semester's students were admitted.
BATCH_YEAR = {1: 2026, 3: 2025, 5: 2024, 7: 2023}

MALE_NAMES = ["Ahmed", "Ali", "Hamza", "Usman", "Bilal", "Hassan", "Hussain", "Zain", "Fahad", "Saad",
              "Umar", "Abdullah", "Talha", "Haris", "Shoaib", "Waleed", "Danish", "Faizan", "Arslan", "Junaid"]
FEMALE_NAMES = ["Ayesha", "Fatima", "Zainab", "Maryam", "Hira", "Sana", "Iqra", "Mahnoor", "Areeba", "Laiba",
                "Noor", "Amna", "Rabia", "Kinza", "Hafsa", "Eman", "Sidra", "Mehwish", "Anum", "Komal"]
LAST_NAMES = ["Khan", "Ahmed", "Malik", "Butt", "Chaudhry", "Sheikh", "Qureshi", "Raza", "Hussain", "Iqbal",
              "Javed", "Akhtar", "Mirza", "Siddiqui", "Abbasi", "Rana", "Bhatti", "Awan", "Gill", "Hashmi"]
FATHER_NAMES = ["Muhammad Aslam", "Tariq Mehmood", "Khalid Hussain", "Imran Ali", "Nadeem Akhtar",
                "Shahid Iqbal", "Javed Iqbal", "Asif Raza", "Zafar Ullah", "Rashid Ahmed", "Saleem Akhtar",
                "Naveed Anjum"]
AREAS = ["Cantt", "Gulberg", "Model Town", "Johar Town", "Township", "DHA", "Iqbal Town",
         "Shadman", "Wapda Town", "Faisal Town", "Samanabad", "Garden Town"]


# ---------------------------------------------------------------------------
# Small helper functions
# ---------------------------------------------------------------------------
def save_json(file_name, data):
    """Writes a Python list into a .json file in the output folder."""
    path = os.path.join(OUTPUT_FOLDER, file_name)
    with open(path, "w", encoding="utf-8") as file:
        json.dump(data, file, indent=1, ensure_ascii=False)
    print("Saved", file_name, "->", len(data), "records")


def random_phone():
    """Makes a fake Pakistani mobile number like 0301-1234567."""
    return "03" + str(random.randint(0, 4)) + str(random.randint(0, 9)) + "-" + str(random.randint(1000000, 9999999))


def grade_from_marks(marks):
    """Converts total marks (out of 100) into [grade, grade points]."""
    if marks >= 85:
        return ["A", 4.0]
    if marks >= 80:
        return ["A-", 3.66]
    if marks >= 75:
        return ["B+", 3.33]
    if marks >= 71:
        return ["B", 3.0]
    if marks >= 68:
        return ["B-", 2.66]
    if marks >= 64:
        return ["C+", 2.33]
    if marks >= 61:
        return ["C", 2.0]
    if marks >= 58:
        return ["C-", 1.66]
    if marks >= 54:
        return ["D+", 1.33]
    if marks >= 50:
        return ["D", 1.0]
    return ["F", 0.0]


def limit(number, smallest, biggest):
    """Keeps a number between smallest and biggest."""
    if number < smallest:
        return smallest
    if number > biggest:
        return biggest
    return number


def all_class_dates():
    """Returns every working date of the semester (no weekends, holidays or mid term week)."""
    dates = []
    current = SEMESTER_START
    while current <= LAST_CLASS_DAY:
        is_weekday = current.weekday() < 5
        is_mid_week = MID_TERM_WEEK_START <= current <= MID_TERM_WEEK_END
        if is_weekday and not is_mid_week and current not in HOLIDAYS:
            dates.append(current)
        current = current + timedelta(days=1)
    return dates


# ---------------------------------------------------------------------------
# Functions that build each table
# ---------------------------------------------------------------------------
def make_teachers():
    teachers = []
    for index, row in enumerate(TEACHERS):
        name_parts = row[1].split(" ")
        email = name_parts[1].lower() + "." + name_parts[-1].lower() + "@campus.demo"
        teachers.append({
            "id": row[0],
            "name": row[1],
            "gender": row[2],
            "designation": row[3],
            "qualification": row[4],
            "department": "Information Technology",
            "email": email,
            "phone": random_phone(),
            "officeRoom": "Faculty Block, Room F-" + str(10 + index),
            "officeHours": [
                {"day": DAYS[index % 5], "startTime": "13:00", "endTime": "14:00"},
                {"day": DAYS[(index + 2) % 5], "startTime": "11:30", "endTime": "12:30"},
            ],
            "joiningDate": str(2010 + (index % 13)) + "-0" + str(1 + index % 9) + "-01",
            "password": "teacher123",
        })
    return teachers


# Turns the COURSES table above into a list of course records (code, title, credit hours, lab or not).
def make_courses():
    courses = []
    for row in COURSES:
        courses.append({
            "code": row[0],
            "title": row[1],
            "shortName": row[2],
            "semester": row[3],
            "creditHours": row[4],
            "hasLab": row[5],
        })
    return courses


def make_offerings():
    """An offering = one course taught to one class this semester by one teacher."""
    offerings = []
    for row in COURSES:
        if row[6] is not None:
            offerings.append({
                "id": "OF" + str(len(offerings) + 1).zfill(2),
                "courseCode": row[0],
                "teacherId": row[6],
                "semester": row[3],
                "section": "A",
                "session": "Fall 2026",
            })
    return offerings


def make_timetable(offerings, courses):
    """Places 2 lectures per offering per week, with no clash for class, teacher or room."""
    course_by_code = {}
    for course in courses:
        course_by_code[course["code"]] = course

    all_slots = []
    for day in DAYS:
        for slot_index in range(len(TIME_SLOTS)):
            all_slots.append([day, slot_index])

    busy = set()   # keys like "class-3-Monday-0", "teacher-T01-Monday-0", "room-L1-Monday-0"
    timetable = []
    for offering in offerings:
        course = course_by_code[offering["courseCode"]]
        used_days = []
        for lecture_number in [1, 2]:
            needs_lab = course["hasLab"] and lecture_number == 2
            random.shuffle(all_slots)
            for day, slot_index in all_slots:
                if day in used_days:
                    continue
                time_key = day + "-" + str(slot_index)
                class_key = "class-" + str(offering["semester"]) + "-" + time_key
                teacher_key = "teacher-" + offering["teacherId"] + "-" + time_key
                if class_key in busy or teacher_key in busy:
                    continue
                room_id = None
                if needs_lab:
                    for lab in ["L1", "L2"]:
                        if "room-" + lab + "-" + time_key not in busy:
                            room_id = lab
                            break
                else:
                    room_id = HOME_ROOM[offering["semester"]]
                if room_id is None:
                    continue
                busy.add(class_key)
                busy.add(teacher_key)
                busy.add("room-" + room_id + "-" + time_key)
                used_days.append(day)
                lecture_type = "Lecture"
                if needs_lab:
                    lecture_type = "Lab"
                timetable.append({
                    "id": "TT" + str(len(timetable) + 1).zfill(3),
                    "offeringId": offering["id"],
                    "day": day,
                    "startTime": TIME_SLOTS[slot_index][0],
                    "endTime": TIME_SLOTS[slot_index][1],
                    "roomId": room_id,
                    "type": lecture_type,
                })
                break
    return timetable


# Makes 120 students: 30 in each running semester (1, 3, 5, 7), with names, roll numbers and contact details.
def make_students():
    students = []
    for semester in ACTIVE_SEMESTERS:
        for roll in range(1, STUDENTS_PER_CLASS + 1):
            gender = random.choice(["Male", "Female"])
            if gender == "Male":
                first_name = random.choice(MALE_NAMES)
            else:
                first_name = random.choice(FEMALE_NAMES)
            last_name = random.choice(LAST_NAMES)
            reg_no = str(BATCH_YEAR[semester]) + "-FLC-" + str(roll).zfill(2)
            # "ability" and "attendanceHabit" are hidden helper values used only to make
            # realistic marks and attendance. They are removed before saving.
            ability = limit(random.gauss(0.68, 0.15), 0.3, 0.98)
            habit = random.uniform(0.86, 0.98)
            if random.random() < 0.10:
                habit = random.uniform(0.60, 0.74)   # some students have short attendance
            students.append({
                "id": "S" + str(len(students) + 1).zfill(3),
                "regNo": reg_no,
                "name": first_name + " " + last_name,
                "fatherName": random.choice(FATHER_NAMES) + " " + last_name,
                "gender": gender,
                "program": "BS Information Technology",
                "semester": semester,
                "section": "A",
                "batch": str(BATCH_YEAR[semester]),
                "email": reg_no.lower() + "@student.campus.demo",
                "phone": random_phone(),
                "address": "House " + str(random.randint(1, 300)) + ", " + random.choice(AREAS) + ", Lahore",
                "admissionDate": str(BATCH_YEAR[semester]) + "-09-01",
                "status": "Active",
                "password": "student123",
                "ability": ability,
                "attendanceHabit": habit,
            })
    return students


def make_attendance_sessions(offerings, timetable, students):
    """One session = one lecture held on one date. We store only the ABSENT students."""
    semester_of_offering = {}
    for offering in offerings:
        semester_of_offering[offering["id"]] = offering["semester"]

    sessions = []
    for class_date in all_class_dates():
        day_name = DAYS[class_date.weekday()]
        for slot in timetable:
            if slot["day"] != day_name:
                continue
            absent_ids = []
            for student in students:
                if student["semester"] != semester_of_offering[slot["offeringId"]]:
                    continue
                if random.random() > student["attendanceHabit"]:
                    absent_ids.append(student["id"])
            sessions.append({
                "id": "AS" + str(len(sessions) + 1).zfill(4),
                "offeringId": slot["offeringId"],
                "date": class_date.isoformat(),
                "startTime": slot["startTime"],
                "absentStudentIds": absent_ids,
            })
    return sessions


# Makes daily attendance of every teacher (Present / Late / Leave / Absent) for every working day from the start of the semester.
def make_teacher_attendance(teachers):
    records = []
    current = SEMESTER_START
    while current <= LAST_CLASS_DAY:
        if current.weekday() < 5 and current not in HOLIDAYS:
            for teacher in teachers:
                chance = random.random()
                if chance < 0.88:
                    status = "Present"
                    check_in = "08:" + str(random.randint(0, 29)).zfill(2)
                elif chance < 0.93:
                    status = "Late"
                    check_in = "08:" + str(random.randint(45, 59)).zfill(2)
                elif chance < 0.98:
                    status = "Leave"
                    check_in = ""
                else:
                    status = "Absent"
                    check_in = ""
                records.append({
                    "teacherId": teacher["id"],
                    "date": current.isoformat(),
                    "status": status,
                    "checkIn": check_in,
                })
        current = current + timedelta(days=1)
    return records


def make_current_marks(students, offerings):
    """Marks of the running semester. Assignment 2 and final exam are not done yet (null)."""
    marks = []
    for student in students:
        for offering in offerings:
            if offering["semester"] != student["semester"]:
                continue
            ability = student["ability"]
            marks.append({
                "studentId": student["id"],
                "offeringId": offering["id"],
                "quiz1": round(limit(random.gauss(ability * 5, 0.8), 0, 5), 1),
                "quiz2": round(limit(random.gauss(ability * 5, 0.8), 0, 5), 1),
                "assignment1": round(limit(random.gauss(ability * 5 + 0.3, 0.6), 0, 5), 1),
                "assignment2": None,
                "mid": round(limit(random.gauss(ability * 30, 3.5), 5, 30)),
                "final": None,
            })
    return marks


def make_past_results(students, courses):
    """Results of semesters a student has already passed (used for transcript and CGPA)."""
    results = []
    for student in students:
        for course in courses:
            if course["semester"] >= student["semester"]:
                continue
            total = round(limit(random.gauss(40 + student["ability"] * 55, 7), 35, 98))
            grade = grade_from_marks(total)
            results.append({
                "studentId": student["id"],
                "courseCode": course["code"],
                "semester": course["semester"],
                "totalMarks": total,
                "grade": grade[0],
                "gradePoints": grade[1],
            })
    return results


# Makes assignments for every running course, and decides which students already submitted them.
def make_assignments(offerings, students):
    assignments = []
    submissions = []
    for index, offering in enumerate(offerings):
        first_due = date(2026, 10, 9) + timedelta(days=index % 6)
        second_due = date(2026, 12, 16) + timedelta(days=index % 5)
        for assignment_number, due in [[1, first_due], [2, second_due]]:
            assignment_id = "AG" + str(len(assignments) + 1).zfill(3)
            assignments.append({
                "id": assignment_id,
                "offeringId": offering["id"],
                "title": "Assignment " + str(assignment_number),
                "description": "Solve all the questions discussed in class. Submit one PDF file.",
                "dueDate": due.isoformat(),
                "totalMarks": 5,
            })
            # Most students submitted the old assignment, only a few submitted the new one.
            chance_to_submit = 0.9
            if assignment_number == 2:
                chance_to_submit = 0.3
            for student in students:
                if student["semester"] == offering["semester"] and random.random() < chance_to_submit:
                    submitted_on = due - timedelta(days=random.randint(1, 4))
                    submissions.append({
                        "id": "SB" + str(len(submissions) + 1).zfill(4),
                        "assignmentId": assignment_id,
                        "studentId": student["id"],
                        "submittedOn": submitted_on.isoformat(),
                        "fileName": student["regNo"] + "_assignment" + str(assignment_number) + ".pdf",
                    })
    return assignments, submissions


# Makes one fee voucher per student. Some are paid, some are still unpaid.
def make_fees(students):
    fees = []
    for student in students:
        is_paid = random.random() < 0.86
        status = "Unpaid"
        paid_on = ""
        if is_paid:
            status = "Paid"
            paid_on = (date(2026, 9, 10) + timedelta(days=random.randint(0, 19))).isoformat()
        number = student["id"][1:]
        fees.append({
            "id": "FV" + number,
            "studentId": student["id"],
            "session": "Fall 2026",
            "voucherNo": "VCH-" + str(260000 + int(number)),
            "tuitionFee": 32000,
            "examFee": 4000,
            "otherCharges": 2500,
            "totalAmount": 38500,
            "dueDate": "2026-09-30",
            "status": status,
            "paidOn": paid_on,
        })
    return fees


def make_quizzes(offerings, question_bank):
    """A few online quizzes already published by teachers on the portal."""
    plan = [["IT-201", "sorting", "Quiz 1: Sorting Algorithms"],
            ["IT-202", "database", "Quiz 1: SQL Basics"],
            ["IT-301", "web", "Quiz 1: HTML, CSS & React"],
            ["IT-403", "security", "Quiz 1: Security Basics"]]
    quizzes = []
    for item in plan:
        offering = None
        for each in offerings:
            if each["courseCode"] == item[0]:
                offering = each
        questions = []
        for question in question_bank:
            if question["topic"] == item[1] and len(questions) < 5:
                questions.append(question)
        quizzes.append({
            "id": "QZ" + str(len(quizzes) + 1).zfill(3),
            "offeringId": offering["id"],
            "teacherId": offering["teacherId"],
            "title": item[2],
            "topic": item[1],
            "durationMinutes": 10,
            "status": "Published",
            "publishedOn": "2026-11-" + str(16 + len(quizzes) * 3),
            "createdWith": "Portal",
            "questions": questions,
        })
    return quizzes


# Makes the list of rooms, labs and halls with their capacity.
def make_rooms():
    rooms = []
    for row in ROOMS:
        rooms.append({"id": row[0], "name": row[1], "type": row[2], "capacity": row[3]})
    return rooms


# Makes a few room bookings that already exist (seminars, events).
def make_bookings():
    return [
        {"id": "BK001", "roomId": "SH", "date": "2026-12-15", "startTime": "10:00", "endTime": "11:30",
         "bookedBy": "T01", "bookedByName": "Dr. Imran Haider", "purpose": "FYP Proposal Defence (7th Semester)"},
        {"id": "BK002", "roomId": "MR", "date": "2026-12-14", "startTime": "13:30", "endTime": "15:00",
         "bookedBy": "T09", "bookedByName": "Mr. Faisal Mehmood", "purpose": "Department Meeting"},
        {"id": "BK003", "roomId": "L2", "date": "2026-12-16", "startTime": "13:30", "endTime": "15:00",
         "bookedBy": "T04", "bookedByName": "Mr. Usman Tariq", "purpose": "Web Engineering extra lab"},
        {"id": "BK004", "roomId": "R201", "date": "2026-12-17", "startTime": "11:30", "endTime": "13:00",
         "bookedBy": "A01", "bookedByName": "Admin Office", "purpose": "Scholarship Interviews"},
        {"id": "BK005", "roomId": "SH", "date": "2026-12-18", "startTime": "08:30", "endTime": "10:00",
         "bookedBy": "T14", "bookedByName": "Ms. Farah Naz", "purpose": "Debate Competition"},
    ]


# Makes a few meeting requests that students already sent to teachers.
def make_meetings(students):
    return [
        {"id": "MT001", "teacherId": "T02", "studentId": students[60]["id"], "studentName": students[60]["name"],
         "date": "2026-12-16", "startTime": "11:30", "purpose": "Discuss DSA assignment", "status": "Pending"},
        {"id": "MT002", "teacherId": "T01", "studentId": students[95]["id"], "studentName": students[95]["name"],
         "date": "2026-12-15", "startTime": "13:00", "purpose": "FYP idea approval", "status": "Accepted"},
        {"id": "MT003", "teacherId": "T05", "studentId": students[35]["id"], "studentName": students[35]["name"],
         "date": "2026-12-17", "startTime": "11:30", "purpose": "Database project help", "status": "Pending"},
    ]


# Makes the notices that show on the dashboards.
def make_notices():
    return [
        {"id": "N001", "date": "2026-12-10", "category": "Exams", "title": "Final Term Examinations - Fall 2026",
         "text": "Final term exams will start from 11 January 2027. The date sheet will be shared on the portal."},
        {"id": "N002", "date": "2026-12-08", "category": "General", "title": "Winter Vacations",
         "text": "The college will remain closed from 24 December 2026 to 1 January 2027. Classes resume on 4 January 2027."},
        {"id": "N003", "date": "2026-12-01", "category": "Academic", "title": "Short Attendance Warning",
         "text": "Students with attendance below 75% in any course will not be allowed to sit in the final exam of that course."},
        {"id": "N004", "date": "2026-11-25", "category": "Events", "title": "FYP Proposal Defence",
         "text": "7th semester groups will defend their FYP proposals on 15 December 2026 in the Seminar Hall."},
        {"id": "N005", "date": "2026-11-18", "category": "Events", "title": "Annual Sports Gala 2026",
         "text": "Sports gala will be held from 21 to 23 December. Register with your class representative."},
        {"id": "N006", "date": "2026-11-05", "category": "General", "title": "Iqbal Day Holiday",
         "text": "The college will remain closed on Monday 9 November 2026 on account of Iqbal Day."},
        {"id": "N007", "date": "2026-10-20", "category": "Exams", "title": "Mid Term Exams",
         "text": "Mid term exams will be held from 26 to 30 October 2026. No regular classes in that week."},
        {"id": "N008", "date": "2026-09-15", "category": "Fee", "title": "Fee Submission Deadline",
         "text": "Fall 2026 fee must be paid before 30 September 2026. Late fee of Rs. 50 per day will be charged after that."},
    ]


# Makes the admin login account.
def make_admins():
    return [{"id": "A01", "name": "Admin Office", "email": "admin@campus.demo", "password": "admin123"}]


def remove_hidden_fields(students):
    """Removes the helper values (ability, habit) that real data would never have."""
    for student in students:
        del student["ability"]
        del student["attendanceHabit"]


def copy_json_file(file_name):
    """Copies a hand-written JSON file from the tools folder into the data folder."""
    with open(os.path.join(TOOLS_FOLDER, file_name), encoding="utf-8") as file:
        data = json.load(file)
    save_json(file_name, data)
    return data


# Copies the hand-written JSON files, runs all the "make_" functions above and saves each result as a JSON file in frontend-only-demo/src/data/.
def main():
    os.makedirs(OUTPUT_FOLDER, exist_ok=True)

    # These three files are written by hand (questions, documents, policy text).
    question_bank = copy_json_file("questionBank.json")
    copy_json_file("documents.json")
    copy_json_file("policyChunks.json")

    teachers = make_teachers()
    courses = make_courses()
    offerings = make_offerings()
    timetable = make_timetable(offerings, courses)
    students = make_students()
    sessions = make_attendance_sessions(offerings, timetable, students)
    current_marks = make_current_marks(students, offerings)
    past_results = make_past_results(students, courses)
    assignments, submissions = make_assignments(offerings, students)
    meetings = make_meetings(students)
    remove_hidden_fields(students)

    save_json("admins.json", make_admins())
    save_json("teachers.json", teachers)
    save_json("courses.json", courses)
    save_json("offerings.json", offerings)
    save_json("rooms.json", make_rooms())
    save_json("timetable.json", timetable)
    save_json("students.json", students)
    save_json("attendanceSessions.json", sessions)
    save_json("teacherAttendance.json", make_teacher_attendance(teachers))
    save_json("marks.json", current_marks)
    save_json("pastResults.json", past_results)
    save_json("assignments.json", assignments)
    save_json("submissions.json", submissions)
    save_json("quizzes.json", make_quizzes(offerings, question_bank))
    save_json("fees.json", make_fees(students))
    save_json("bookings.json", make_bookings())
    save_json("meetings.json", meetings)
    save_json("notices.json", make_notices())


main()
