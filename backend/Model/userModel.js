// import pool from "../config/db.js"

// //create new user
// export const createUser = async(name,email,address,password) => {
//     const query = `
//     INSERT INTO Store (name,email,address,password)
//     VALUES($!,$2,$3,$4)
//     RETURNING *;
//     `;
//     const values = [name,email,address,password];
//     const result = await pool.query(query,values);
//     return result.rows[0];
// }

