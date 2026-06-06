<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Student Management Portal</title>

<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head>

<body>

<!-- Navbar -->
<nav class="navbar navbar-expand-lg navbar-dark bg-primary">
<div class="container">

<a class="navbar-brand" href="#">
<img src="images/logo.png" width="40">
 College Portal
</a>

<button class="navbar-toggler" data-bs-toggle="collapse"
data-bs-target="#menu">
<span class="navbar-toggler-icon"></span>
</button>

<div class="collapse navbar-collapse" id="menu">

<ul class="navbar-nav ms-auto">

<li class="nav-item">
<a class="nav-link active" href="index.html">Home</a>
</li>

<li class="nav-item">
<a class="nav-link" href="#">About</a>
</li>

<li class="nav-item dropdown">
<a class="nav-link dropdown-toggle"
data-bs-toggle="dropdown" href="#">
Courses
</a>

<ul class="dropdown-menu">
<li><a class="dropdown-item" href="#">CSE</a></li>
<li><a class="dropdown-item" href="#">ECE</a></li>
<li><a class="dropdown-item" href="#">EEE</a></li>
</ul>
</li>

<li class="nav-item">
<a class="nav-link" href="contact.html">Contact</a>
</li>

</ul>

<a href="registration.html" class="btn btn-warning ms-3">
Login
</a>

</div>
</div>
</nav>

<!-- Hero Section -->

<section class="hero text-center text-white">
<div class="container">

<h1>Welcome to Student Management Portal</h1>

<p>
Manage Students, Attendance and Results Efficiently
</p>

<a href="registration.html"
class="btn btn-lg btn-warning">
Register Now
</a>

</div>
</section>

<!-- Carousel -->

<div id="slider" class="carousel slide" data-bs-ride="carousel">

<div class="carousel-inner">

<div class="carousel-item active">
<img src="images/hero.jpg"
class="d-block w-100">
</div>

<div class="carousel-item">
<img src="images/attendance.jpg"
class="d-block w-100">
</div>

<div class="carousel-item">
<img src="images/results.jpg"
class="d-block w-100">
</div>

</div>

<button class="carousel-control-prev"
data-bs-target="#slider"
data-bs-slide="prev">

<span class="carousel-control-prev-icon"></span>

</button>

<button class="carousel-control-next"
data-bs-target="#slider"
data-bs-slide="next">

<span class="carousel-control-next-icon"></span>

</button>

</div>

<!-- Features -->

<div class="container mt-5">

<div class="row g-4">

<div class="col-md-4">
<div class="card">

<img src="images/registration.jpg"
class="card-img-top">

<div class="card-body">

<h4>Student Registration</h4>

<p>
Register and maintain student details.
</p>

<button class="btn btn-primary">
Learn More
</button>

</div>
</div>
</div>

<div class="col-md-4">
<div class="card">

<img src="images/attendance.jpg"
class="card-img-top">

<div class="card-body">

<h4>Attendance Management</h4>

<p>
Track attendance records easily.
</p>

<button class="btn btn-success">
Learn More
</button>

</div>
</div>
</div>

<div class="col-md-4">
<div class="card">

<img src="images/results.jpg"
class="card-img-top">

<div class="card-body">

<h4>Results Management</h4>

<p>
Manage and publish results quickly.
</p>

<button class="btn btn-danger">
Learn More
</button>

</div>
</div>
</div>

</div>
</div>

<!-- Announcement Alert -->

<div class="container mt-5">

<div class="alert alert-info">
Admissions Open for 2026 Batch
</div>

</div>

<!-- FAQ -->

<div class="container mt-5">

<h2>FAQ</h2>

<div class="accordion" id="faq">

<div class="accordion-item">
<h2 class="accordion-header">

<button class="accordion-button"
data-bs-toggle="collapse"
data-bs-target="#q1">

How to Register?

</button>

</h2>

<div id="q1"
class="accordion-collapse collapse show">

<div class="accordion-body">
Fill registration form and submit.
</div>

</div>
</div>

</div>
</div>

<!-- Footer -->

<footer class="bg-dark text-white text-center p-3 mt-5">

<p>
© 2026 Student Management Portal
</p>

<a href="#" class="text-white">Facebook</a> |
<a href="#" class="text-white">Instagram</a> |
<a href="#" class="text-white">LinkedIn</a>

</footer>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

</body>
</html>