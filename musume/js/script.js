// Smooth scrolling for navbar links
document.querySelectorAll('a.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        if(this.hash !== "") {
            e.preventDefault();
            const hash = this.hash;
            document.querySelector(hash).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Example: confirm before deleting in admin tables
document.querySelectorAll('.btn-danger').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const confirmDelete = confirm("Are you sure you want to delete this record?");
        if(!confirmDelete) {
            e.preventDefault();
        }
    });
});

