import sql from "@/app/api/utils/sql";

// GET - Get user profile
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    const id = searchParams.get('id');

    if (!email && !id) {
      return Response.json({ error: "Email or ID is required" }, { status: 400 });
    }

    let user;
    if (id) {
      const users = await sql`SELECT * FROM users WHERE id = ${id}`;
      user = users[0];
    } else {
      const users = await sql`SELECT * FROM users WHERE email = ${email}`;
      user = users[0];
    }

    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    return Response.json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    return Response.json({ error: "Failed to fetch user" }, { status: 500 });
  }
}

// POST - Create new user profile
export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      email, 
      name, 
      current_role, 
      experience_level, 
      industry, 
      location, 
      career_goals, 
      skills = [] 
    } = body;

    if (!email || !name) {
      return Response.json({ error: "Email and name are required" }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO users (email, name, current_role, experience_level, industry, location, career_goals, skills)
      VALUES (${email}, ${name}, ${current_role}, ${experience_level}, ${industry}, ${location}, ${career_goals}, ${skills})
      RETURNING *
    `;

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Error creating user:", error);
    if (error.message.includes('duplicate key')) {
      return Response.json({ error: "User with this email already exists" }, { status: 409 });
    }
    return Response.json({ error: "Failed to create user" }, { status: 500 });
  }
}

// PUT - Update user profile
export async function PUT(request) {
  try {
    const body = await request.json();
    const { 
      id,
      name, 
      current_role, 
      experience_level, 
      industry, 
      location, 
      career_goals, 
      skills,
      career_score
    } = body;

    if (!id) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    // Build update query dynamically
    const updateFields = [];
    const values = [id];
    let paramIndex = 2;

    if (name !== undefined) {
      updateFields.push(`name = $${paramIndex++}`);
      values.push(name);
    }
    if (current_role !== undefined) {
      updateFields.push(`current_role = $${paramIndex++}`);
      values.push(current_role);
    }
    if (experience_level !== undefined) {
      updateFields.push(`experience_level = $${paramIndex++}`);
      values.push(experience_level);
    }
    if (industry !== undefined) {
      updateFields.push(`industry = $${paramIndex++}`);
      values.push(industry);
    }
    if (location !== undefined) {
      updateFields.push(`location = $${paramIndex++}`);
      values.push(location);
    }
    if (career_goals !== undefined) {
      updateFields.push(`career_goals = $${paramIndex++}`);
      values.push(career_goals);
    }
    if (skills !== undefined) {
      updateFields.push(`skills = $${paramIndex++}`);
      values.push(skills);
    }
    if (career_score !== undefined) {
      updateFields.push(`career_score = $${paramIndex++}`);
      values.push(career_score);
    }

    if (updateFields.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    updateFields.push(`updated_at = CURRENT_TIMESTAMP`);

    const query = `
      UPDATE users 
      SET ${updateFields.join(', ')} 
      WHERE id = $1 
      RETURNING *
    `;

    const result = await sql(query, values);

    if (result.length === 0) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error("Error updating user:", error);
    return Response.json({ error: "Failed to update user" }, { status: 500 });
  }
}