import request from "supertest";
import app from "./index.js";


describe("GET /", () => {
  it("should return Working message", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: "Working" });
  });
});


// describe("POST /activity", () => {
//   it("should save activity when all fields are provided", async () => {
//     const payload = { userId: 1, action: "login" };
//     const res = await request(app).post("/activity").send(payload);
    
//     expect(res.status).toBe(200);
//     expect(res.body.status).toBe(true);
//     expect(res.body.message).toBe("Activity saved successfully");
//   });

//   it("should fail when fields are missing", async () => {
//     const res = await request(app).post("/activity").send({ action: "login" });
//     expect(res.status).toBe(400);
//     expect(res.body.status).toBe(false);
//   });
// });



describe("GET /activity/:userId", () => {
  it("should return activities for a user", async () => {
    const res = await request(app).get("/activity/1");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});


describe("GET /activity/:userId/summary",()=>{
    it("should return activity summary for a user",async()=>{
        const res=await request(app).get("/activity/1/summary");
        expect(res.status).toBe(200);
        expect(res.body.status).toBe(true);
        expect(Array.isArray(res.body.summary)).toBe(true);
    })
})


