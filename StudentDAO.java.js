import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request, { params }) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
    
    const student = await sql`
      SELECT * FROM students WHERE id = ${parseInt(id)}
    `;

    if (student.length === 0) {
      return Response.json({ error: "Student not found" }, { status: 404 });
    }

    return Response.json({ student: student[0] });
  } catch (error) {
    console.error("Error fetching student:", error);
    return Response.json({ error: "Failed to fetch student" }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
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
      UPDATE students 
      SET name = ${name}, roll_no = ${rollNo}, department = ${department}, 
          email = ${email}, phone = ${phone}, marks = ${marks},
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${parseInt(id)}
      RETURNING *
    `;

    if (student.length === 0) {
      return Response.json({ error: "Student not found" }, { status: 404 });
    }

    return Response.json({ student: student[0] });
  } catch (error) {
    console.error("Error updating student:", error);
    if (error.message.includes('duplicate key')) {
      return Response.json({ error: "Roll number or email already exists" }, { status: 409 });
    }
    return Response.json({ error: "Failed to update student" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
    
    const student = await sql`
      DELETE FROM students WHERE id = ${parseInt(id)} RETURNING *
    `;

    if (student.length === 0) {
      return Response.json({ error: "Student not found" }, { status: 404 });
    }

    return Response.json({ message: "Student deleted successfully" });
  } catch (error) {
    console.error("Error deleting student:", error);
    return Response.json({ error: "Failed to delete student" }, { status: 500 });
  }
}