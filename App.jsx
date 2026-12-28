
import React from "react";

function App() {
  return (
    <div>
      <h1>Registration Form</h1>

      <form>
        <label>Full Name:</label><br />
        <input type="text" placeholder="Enter Full Name" required />
        <br /><br />

        <label>Email Address:</label><br />
        <input type="email" placeholder="Enter Email" required />
        <br /><br />

        <label>Phone Number:</label><br />
        <input type="tel" placeholder="Enter Phone Number" required />
        <br /><br />

        <label>Password:</label><br />
        <input type="password" placeholder="Enter Password" required />
        <br /><br />

        <label>Confirm Password:</label><br />
        <input type="password" placeholder="Confirm Password" required />
        <br /><br />

        <label>Gender:</label><br />
        <input type="radio" name="gender" /> Male
        <input type="radio" name="gender" /> Female
        <input type="radio" name="gender" /> Other
        <br /><br />

        <label>Date of Birth:</label><br />
        <input type="date" />
        <br /><br />

        <label>Course:</label><br />
        <select>
          <option>Select Course</option>
          <option>B.Sc Computer Science</option>
          <option>BCA</option>
          <option>B.Com</option>
          <option>BBA</option>
        </select>
        <br /><br />

        <label>Address:</label><br />
        <textarea rows="4" cols="30" placeholder="Enter Address"></textarea>
        <br /><br />

        <input type="checkbox" /> I agree to Terms and Conditions.
        <br /><br />

        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </form>
    </div>
  );
}

export default App;
