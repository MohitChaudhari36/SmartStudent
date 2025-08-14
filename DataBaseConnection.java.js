import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const department = searchParams.get('department') || '';
    const minMarks = searchParams.get('minMarks') || '';
    const maxMarks = searchParams.get('maxMarks') || '';

    let query = 'SELECT * FROM students WHERE 1=1';
    const values = [];
    let paramCount = 0;

    if (search) {
      paramCount++;
      query += ` AND (LOWER(name) LIKE LOWER($${paramCount}) OR LOWER(roll_no) LIKE LOWER($${paramCount}) OR LOWER(email) LIKE LOWER($${paramCount}))`;
      values.push(`%${search}%`);
    }

    if (department) {
      paramCount++;
      query += ` AND LOWER(department) = LOWER($${paramCount})`;
      values.push(department);
    }

    if (minMarks) {
      paramCount++;
      query += ` AND marks >= $${paramCount}`;
      values.push(parseInt(minMarks));
    }

    if (maxMarks) {
      paramCount++;
      query += ` AND marks <= $${paramCount}`;
      values.push(parseInt(maxMarks));
    }

    query += ' ORDER BY name ASC';

    const students = await sql(query, values);
    
    return Response.json({ students });
  } catch (error) {
    console.error("Error fetching students:", error);
    return Response.json({ error: "Failed to fetch students" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, rollNo, department, email, phone, marks } = body;

    // Validation
    if (!name || !rollNo || !department || !email || !phone || marks === undefined) {
      return Response.json({ error: "All fields are required" }, { status: 400 });
    }

    if (marks < 0 || marks > 100) {
      return Response.json({ error: "Marks must be between 0 and 100" }, { status: 400 });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json({ error: "Invalid email format" }, { status: 400 });
    }

    const student = await sql`
      INSERT INTO students (name, roll_no, department, email, phone, marks)
      VALUES (${name}, ${rollNo}, ${department}, ${email}, ${phone}, ${marks})
      RETURNING *
    `;

    return Response.json({ student: student[0] }, { status: 201 });
  } catch (error) {
    console.error("Error creating student:", error);
    if (error.message.includes('duplicate key')) {
      return Response.json({ error: "Roll number or email already exists" }, { status: 409 });
    }
    return Response.json({ error: "Failed to create student" }, { status: 500 });
  }
}