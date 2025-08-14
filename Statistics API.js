import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [totalStudents, marksStats, departmentStats] = await sql.transaction([
      sql`SELECT COUNT(*) as total FROM students`,
      sql`SELECT 
            MAX(marks) as highest_marks,
            MIN(marks) as lowest_marks,
            ROUND(AVG(marks)::numeric, 2) as average_marks
          FROM students`,
      sql`SELECT 
            department,
            COUNT(*) as student_count,
            ROUND(AVG(marks)::numeric, 2) as avg_marks
          FROM students 
          GROUP BY department 
          ORDER BY student_count DESC`
    ]);

    const statistics = {
      totalStudents: parseInt(totalStudents[0].total),
      highestMarks: marksStats[0].highest_marks,
      lowestMarks: marksStats[0].lowest_marks,
      averageMarks: parseFloat(marksStats[0].average_marks) || 0,
      departmentWise: departmentStats.map(dept => ({
        department: dept.department,
        studentCount: parseInt(dept.student_count),
        averageMarks: parseFloat(dept.avg_marks) || 0
      }))
    };

    return Response.json({ statistics });
  } catch (error) {
    console.error("Error fetching statistics:", error);
    return Response.json({ error: "Failed to fetch statistics" }, { status: 500 });
  }
}