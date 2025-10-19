import sql from "@/app/api/utils/sql";

// GET - Get job recommendations for a user
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('user_id');
    const limit = searchParams.get('limit') || '10';
    const saved_only = searchParams.get('saved_only') === 'true';

    if (!userId) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    let query = `
      SELECT * FROM job_recommendations 
      WHERE user_id = $1
    `;
    const values = [userId];

    if (saved_only) {
      query += ` AND is_saved = true`;
    }

    query += ` ORDER BY match_score DESC, recommended_at DESC LIMIT $${values.length + 1}`;
    values.push(parseInt(limit));

    const recommendations = await sql(query, values);

    return Response.json(recommendations);
  } catch (error) {
    console.error("Error fetching job recommendations:", error);
    return Response.json({ error: "Failed to fetch job recommendations" }, { status: 500 });
  }
}

// POST - Create new job recommendation
export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      user_id,
      job_title,
      company_name,
      job_description,
      salary_range,
      location,
      job_url,
      match_score,
      match_reasons
    } = body;

    if (!user_id || !job_title || !company_name) {
      return Response.json({ error: "User ID, job title, and company name are required" }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO job_recommendations (
        user_id, job_title, company_name, job_description, 
        salary_range, location, job_url, match_score, match_reasons
      )
      VALUES (
        ${user_id}, ${job_title}, ${company_name}, ${job_description},
        ${salary_range}, ${location}, ${job_url}, ${match_score}, ${match_reasons}
      )
      RETURNING *
    `;

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Error creating job recommendation:", error);
    return Response.json({ error: "Failed to create job recommendation" }, { status: 500 });
  }
}

// PUT - Update job recommendation (mark as viewed, saved, etc.)
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, is_viewed, is_saved } = body;

    if (!id) {
      return Response.json({ error: "Recommendation ID is required" }, { status: 400 });
    }

    const updateFields = [];
    const values = [id];
    let paramIndex = 2;

    if (is_viewed !== undefined) {
      updateFields.push(`is_viewed = $${paramIndex++}`);
      values.push(is_viewed);
    }
    if (is_saved !== undefined) {
      updateFields.push(`is_saved = $${paramIndex++}`);
      values.push(is_saved);
    }

    if (updateFields.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    const query = `
      UPDATE job_recommendations 
      SET ${updateFields.join(', ')} 
      WHERE id = $1 
      RETURNING *
    `;

    const result = await sql(query, values);

    if (result.length === 0) {
      return Response.json({ error: "Job recommendation not found" }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error("Error updating job recommendation:", error);
    return Response.json({ error: "Failed to update job recommendation" }, { status: 500 });
  }
}