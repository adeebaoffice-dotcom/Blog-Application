
const API = "https://blog-backend-myu7.onrender.com/api/posts";

let editingId = null;


// Show form
function showForm() {

    editingId = null;

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("content").value = "";

    document.getElementById("formHeading").innerText = "Create Blog";

    document.getElementById("submitBtn").innerText = "Publish Blog";

    document.getElementById("blogForm").style.display = "block";
}


// Close form
function closeForm() {

    document.getElementById("blogForm").style.display = "none";

    editingId = null;
}


// Get all blogs
function getBlogs() {

    fetch(API)

        .then(response => {

            if (!response.ok) {
                throw new Error("Unable to fetch blogs");
            }

            return response.json();

        })

        .then(data => {

            let output = "";

            if (data.length === 0) {
                output = "<p>No blogs available.</p>";
            }

            data.forEach(blog => {

                output += `
                    <div class="blog-card">

                        <h2>${blog.title}</h2>

                        <p>${blog.content}</p>

                        <h4>Author: ${blog.author}</h4>

                        <button onclick="editBlog(${blog.id})">
                            Edit
                        </button>

                        <button onclick="deleteBlog(${blog.id})">
                            Delete
                        </button>

                    </div>
                `;

            });

            document.getElementById("blogs").innerHTML = output;

        })

        .catch(error => {

            console.log("Error:", error);

            document.getElementById("blogs").innerHTML =
                "<p>Unable to load blogs. Check backend connection.</p>";

        });
}


// Create and Update blog
function saveBlog() {

    let title = document.getElementById("title").value.trim();

    let author = document.getElementById("author").value.trim();

    let content = document.getElementById("content").value.trim();


    if (title === "" || author === "" || content === "") {

        alert("Please fill all fields");

        return;
    }


    let blog = {

        title: title,
        author: author,
        content: content

    };


    let method = editingId === null ? "POST" : "PUT";

    let url = editingId === null ? API : API + "/" + editingId;


    fetch(url, {

        method: method,

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(blog)

    })

        .then(response => {

            if (!response.ok) {
                throw new Error("Unable to save blog");
            }

            return response.json();

        })

        .then(data => {

            if (editingId === null) {

                alert("Blog created successfully!");

            } else {

                alert("Blog updated successfully!");

            }

            editingId = null;

            document.getElementById("title").value = "";
            document.getElementById("author").value = "";
            document.getElementById("content").value = "";

            document.getElementById("blogForm").style.display = "none";

            getBlogs();

        })

        .catch(error => {

            console.log(error);

            alert(error.message);

        });

}


// Edit blog
function editBlog(id) {

    fetch(API + "/" + id)

        .then(response => {

            if (!response.ok) {
                throw new Error("Blog not found");
            }

            return response.json();

        })

        .then(blog => {

            editingId = id;

            document.getElementById("title").value = blog.title;

            document.getElementById("author").value = blog.author;

            document.getElementById("content").value = blog.content;

            document.getElementById("formHeading").innerText = "Edit Blog";

            document.getElementById("submitBtn").innerText = "Update Blog";

            document.getElementById("blogForm").style.display = "block";

        })

        .catch(error => {

            console.log(error);

            alert(error.message);

        });

}


// Delete blog
function deleteBlog(id) {

    let confirmDelete = confirm("Are you sure you want to delete this blog?");

    if (confirmDelete) {

        fetch(API + "/" + id, {

            method: "DELETE"

        })

            .then(response => {

                if (!response.ok) {
                    throw new Error("Unable to delete blog");
                }

                alert("Blog deleted successfully!");

                getBlogs();

            })

            .catch(error => {

                console.log(error);

                alert(error.message);

            });

    }

}


// Load blogs when page opens
getBlogs();
