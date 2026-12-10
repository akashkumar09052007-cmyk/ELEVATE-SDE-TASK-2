// ---------- 1. Dummy data (baad me backend se aayega) ----------
var applications = [
    { id: "APP-0001", name: "Rahul Sharma", phone: "9876543210", gender: "Male", city: "Kolkata", state: "West Bengal", status: "Pending", date: "2026-12-01" },
    { id: "APP-0002", name: "Priya Das", phone: "9123456780", gender: "Female", city: "Mumbai", state: "Maharashtra", status: "Approved", date: "2026-11-20" },
    { id: "APP-0003", name: "Amit Kumar", phone: "9988776655", gender: "Male", city: "Patna", state: "Bihar", status: "Rejected", date: "2026-11-15" }
];

var certificates = [
    { id: "CERT-0001", name: "Priya Das", phone: "9123456780", city: "Mumbai", state: "Maharashtra", issued: "2026-11-22", status: "Valid" },
    { id: "CERT-0002", name: "Sneha Roy", phone: "9000011111", city: "Pune", state: "Maharashtra", issued: "2026-10-05", status: "Revoked" }
];

var states = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"];

var isAdmin = false;

// ---------- 2. Chhote helper functions ----------
function pad(n) { return String(n).padStart(4, "0"); }

function today() { return new Date().toISOString().slice(0, 10); }

function cleanId(v) { return v.trim().toUpperCase().replace("#", ""); }

function $(id) { return document.getElementById(id); }

// ---------- 3. PAGE 1: Home (/) ----------
function homePage() {
    return '<div class="card center">' +
        '<h1>CredVault</h1>' +
        '<div class="tag">Certificate Issuing &amp; Verification Platform</div>' +
        '<div class="home-btns">' +
        '<button onclick="go(\'request\')">Request Certificate</button>' +
        '<button onclick="go(\'track\')">Track Application</button>' +
        '<button onclick="go(\'verify\')">Verify Certificate</button>' +
        '</div></div>';
}

// ---------- PAGE 2: Request Certificate (/request) ----------
function requestPage() {
    var opts = states.map(function(s) { return '<option>' + s + '</option>'; }).join("");
    return '<div class="card"><h1>Request Certificate</h1><div id="out"></div>' +
        '<label>Name</label><input type="text" id="name"><div class="err" id="e-name"></div>' +
        '<label>Phone</label><input type="text" id="phone" inputmode="numeric" maxlength="10"><div class="err" id="e-phone"></div>' +
        '<label>Gender</label><div class="radios">' +
        '<label><input type="radio" name="gender" value="Male"> Male</label>' +
        '<label><input type="radio" name="gender" value="Female"> Female</label>' +
        '<label><input type="radio" name="gender" value="Other"> Other</label>' +
        '</div><div class="err" id="e-gender"></div>' +
        '<label>City</label><input type="text" id="city"><div class="err" id="e-city"></div>' +
        '<label>State</label><select id="state"><option value="">-- Select State --</option>' + opts + '</select><div class="err" id="e-state"></div>' +
        '<button onclick="submitRequest()">Submit</button></div>';
}

function submitRequest() {
    var name = $("name").value.trim();
    var phone = $("phone").value.trim();
    var city = $("city").value.trim();
    var state = $("state").value;
    var g = document.querySelector('input[name=gender]:checked');
    var ok = true;

    function check(key, bad, text) {
        $("e-" + key).textContent = bad ? text : "";
        if (bad) ok = false;
    }

    // Basic validation (empty fields)
    check("name", !name, "Name is required");
    check("phone", !/^\d{10}$/.test(phone), "Enter a valid 10 digit phone number");
    check("gender", !g, "Please select gender");
    check("city", !city, "City is required");
    check("state", !state, "Please select a state");
    if (!ok) return;

    var id = "APP-" + pad(applications.length + 1);
    applications.push({ id: id, name: name, phone: phone, gender: g.value, city: city, state: state, status: "Pending", date: today() });

    $("out").innerHTML = '<div class="msg ok">Application submitted successfully!<br>Application ID: <b>#' + id + '</b></div>';
    $("name").value = $("phone").value = $("city").value = "";
    $("state").value = "";
    g.checked = false;
}

// ---------- PAGE 3: Track Application (/track) ----------
function trackPage() {
    return '<div class="card"><h1>Track Application</h1>' +
        '<label>Application ID</label>' +
        '<input type="text" id="appid" placeholder="e.g. APP-0001"><div class="err" id="e-appid"></div>' +
        '<button onclick="trackApp()">Track</button><div id="out"></div></div>';
}

function trackApp() {
    var v = cleanId($("appid").value);
    if (!v) { $("e-appid").textContent = "Application ID is required";
        $("out").innerHTML = ""; return; }
    $("e-appid").textContent = "";

    var a = applications.find(function(x) { return x.id === v; });
    if (a) {
        $("out").innerHTML = '<div class="msg ok"><b>Name:</b> ' + a.name +
            '<br><b>Status:</b> <span class="s-' + a.status + '">' + a.status + '</span>' +
            '<br><b>Submission Date:</b> ' + a.date + '</div>';
    } else {
        $("out").innerHTML = '<div class="msg bad">Application not found. Please check the ID.</div>';
    }
}

// ---------- PAGE 4: Verify Certificate (/verify) ----------
function verifyPage() {
    return '<div class="card"><h1>Verify Certificate</h1>' +
        '<label>Certificate ID</label>' +
        '<input type="text" id="certid" placeholder="e.g. CERT-0001"><div class="err" id="e-certid"></div>' +
        '<button onclick="verifyCert()">Verify</button><div id="out"></div></div>';
}

function verifyCert() {
    var v = cleanId($("certid").value);
    if (!v) { $("e-certid").textContent = "Certificate ID is required";
        $("out").innerHTML = ""; return; }
    $("e-certid").textContent = "";

    var c = certificates.find(function(x) { return x.id === v; });
    if (c) {
        $("out").innerHTML = '<div class="msg ok"><b>Name:</b> ' + c.name +
            '<br><b>Phone:</b> ' + c.phone +
            '<br><b>Issued on:</b> ' + c.issued +
            '<br><b>Status:</b> <span class="s-' + c.status + '">' + c.status + '</span></div>';
    } else {
        $("out").innerHTML = '<div class="msg bad">Certificate not found (Status: Not Found).</div>';
    }
}

// ---------- PAGE 5: Admin Login (/admin/login) ----------
function loginPage() {
    return '<div class="card"><h1>Admin Login</h1>' +
        '<label>Username</label><input type="text" id="user">' +
        '<label>Password</label><input type="password" id="pass"><div class="err" id="e-login"></div>' +
        '<button onclick="login()">Login</button>' +
        '<p style="color:var(--muted);font-size:13px">Demo: admin / admin</p></div>';
}

function login() {
    var u = $("user").value.trim();
    var p = $("pass").value;
    if (!u || !p) { $("e-login").textContent = "Username and password are required"; return; }
    if (u === "admin" && p === "admin") {
        isAdmin = true;
        go("admin-applications");
    } else {
        $("e-login").textContent = "Invalid username or password";
    }
}

// ---------- PAGE 6: Admin Applications (/admin/applications) ----------
function applicationsPage() {
    var rows = applications.map(function(a, i) {
        var done = a.status !== "Pending";
        return '<tr><td>' + a.id + '</td><td>' + a.name + '</td><td>' + a.phone + '</td><td>' + a.gender +
            '</td><td>' + a.city + '</td><td>' + a.state +
            '</td><td class="s-' + a.status + '">' + a.status + '</td>' +
            '<td><button class="sm green" ' + (done ? "disabled" : "") + ' onclick="issue(' + i + ')">Issue</button>' +
            '<button class="sm red" ' + (done ? "disabled" : "") + ' onclick="reject(' + i + ')">Reject</button></td></tr>';
    }).join("");

    return '<h1>Applications</h1><div class="card wide"><table>' +
        '<tr><th>Application ID</th><th>Name</th><th>Phone</th><th>Gender</th><th>City</th><th>State</th><th>Status</th><th>Action</th></tr>' +
        rows + '</table></div>';
}

function issue(i) {
    var a = applications[i];
    a.status = "Approved";
    certificates.push({ id: "CERT-" + pad(certificates.length + 1), name: a.name, phone: a.phone, city: a.city, state: a.state, issued: today(), status: "Valid" });
    render();
}

function reject(i) {
    applications[i].status = "Rejected";
    render();
}

// ---------- PAGE 7: Admin Certificates (/admin/certificates) ----------
function certificatesPage() {
    var rows = certificates.map(function(c, i) {
        return '<tr><td>' + c.id + '</td><td>' + c.name + '</td><td>' + c.phone + '</td><td>' + c.city +
            '</td><td>' + c.state + '</td><td>' + c.issued +
            '</td><td class="s-' + c.status + '">' + c.status + '</td>' +
            '<td><button class="sm red" ' + (c.status === "Revoked" ? "disabled" : "") + ' onclick="revoke(' + i + ')">Revoke</button></td></tr>';
    }).join("");

    return '<h1>Certificates</h1><div class="card wide"><table>' +
        '<tr><th>Certificate ID</th><th>Name</th><th>Phone</th><th>City</th><th>State</th><th>Issued On</th><th>Status</th><th>Action</th></tr>' +
        rows + '</table></div>';
}

function revoke(i) {
    certificates[i].status = "Revoked";
    render();
}

// ---------- 4. Router: URL ke # se page dikhata hai ----------
var pages = {
    "home": homePage,
    "request": requestPage,
    "track": trackPage,
    "verify": verifyPage,
    "admin-login": loginPage,
    "admin-applications": applicationsPage,
    "admin-certificates": certificatesPage
};

function go(name) { location.hash = name; }

function render() {
    var name = location.hash.slice(1) || "home";
    if (!pages[name]) name = "home";

    // Login ke bina admin pages nahi khulenge
    if (name.indexOf("admin-") === 0 && name !== "admin-login" && !isAdmin) {
        name = "admin-login";
    }

    var html = pages[name]();
    if (isAdmin && name.indexOf("admin-") === 0) {
        html = '<p><a href="#admin-applications">Applications</a> | <a href="#admin-certificates">Certificates</a></p>' + html;
    }

    $("app").innerHTML = html;
    $("logout").style.display = isAdmin ? "inline" : "none";
}

$("logout").onclick = function(e) {
    e.preventDefault();
    isAdmin = false;
    go("admin-login");
};

window.addEventListener("hashchange", render);
render();