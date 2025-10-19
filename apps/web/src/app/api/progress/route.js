import sql from "@/app/api/utils/sql";

// GET - Get user progress activities
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('user_id');
    const limit = searchParams.get('limit') || '20';
    const activity_type = searchParams.get('activity_type');

    if (!userId) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    let query = `
      SELECT * FROM progress_activities 
      WHERE user_id = $1
    `;
    const values = [userId];

    if (activity_type) {
      query += ` AND activity_type = $${values.length + 1}`;
      values.push(activity_type);
    }

    query += ` ORDER BY completed_at DESC LIMIT $${values.length + 1}`;
    values.push(parseInt(limit));

    const activities = await sql(query, values);

    return Response.json(activities);
  } catch (error) {
    console.error("Error fetching progress activities:", error);
    return Response.json({ error: "Failed to fetch progress activities" }, { status: 500 });
  }
}

// POST - Create new progress activity
export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      user_id,
      activity_type,
      activity_title,
      description,
      status = 'completed',
      points = 0
    } = body;

    if (!user_id || !activity_type || !activity_title) {
      return Response.json({ error: "User ID, activity type, and title are required" }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO progress_activities (
        user_id, activity_type, activity_title, description, status, points
      )
      VALUES (
        ${user_id}, ${activity_type}, ${activity_title}, ${description}, ${status}, ${points}
      )
      RETURNING *
    `;

    // Update user's career score based on points earned
    if (points > 0) {
      await sql`
        UPDATE users 
        SET career_score = career_score + ${points}
        WHERE id = ${user_id}
      `;
    }

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Error creating progress activity:", error);
    return Response.json({ error: "Failed to create progress activity" }, { status: 500 });
  }
}

// PUT - Update progress activity
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, status, points, description } = body;

    if (!id) {
      return Response.json({ error: "Activity ID is required" }, { status: 400 });
    }

    const updateFields = [];
    const values = [id];
    let paramIndex = 2;

    if (status !== undefined) {
      updateFields.push(`status = $${paramIndex++}`);
      values.push(status);
    }
    if (points !== undefined) {
      updateFields.push(`points = $${paramIndex++}`);
      values.push(points);
    }
    if (description !== undefined) {
      updateFields.push(`description = $${paramIndex++}`);
      values.push(description);
    }

    if (updateFields.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    const query = `
      UPDATE progress_activities 
      SET ${updateFields.join(', ')} 
      WHERE id = $1 
      RETURNING *
    `;

    const result = await sql(query, values);

    if (result.length === 0) {
      return Response.json({ error: "Progress activity not found" }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error("Error updating progress activity:", error);
    return Response.json({ error: "Failed to update progress activity" }, { status: 500 });
  }
}