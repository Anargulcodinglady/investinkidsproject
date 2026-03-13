import os
import re

files = ['index.html', 'about.html', 'courses.html', 'why-us.html', 'pricing.html', 'enroll.html']

nav_replace = """<div class="nav-links" id="nav-links">
                <a href="index.html" class="nav-link">Home</a>
                <a href="about.html" class="nav-link">About</a>
                <a href="courses.html" class="nav-link">Courses</a>
                <a href="why-us.html" class="nav-link">Why Us</a>
                <a href="pricing.html" class="nav-link">Pricing</a>
                <a href="enroll.html" class="btn btn-primary nav-btn">Enroll Now</a>
            </div>"""

def extract_section(content, start_marker, end_marker):
    start = content.find(start_marker)
    end = content.find(end_marker)
    if start != -1 and end != -1:
        return content[start:end]
    return ""

def process_file():
    # Read the original full file which we know is still in index.html, well we'll just read index.html
    # wait, index.html might have been modified if I ran split.js. But index.html had everything.
    with open('index.html', 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Update 3+ to 20+
    content = content.replace('<span class="number">3+</span>', '<span class="number">20+</span>')
    
    # 2. Update navigation
    # Using regex to replace the nav-links div
    content = re.sub(r'<div class="nav-links" id="nav-links">.*?</div>', nav_replace, content, flags=re.DOTALL)
    
    # 3. Fix footer links
    content = content.replace('href="#home"', 'href="index.html"')
    content = content.replace('href="#about"', 'href="about.html"')
    content = content.replace('href="#courses"', 'href="courses.html"')
    content = content.replace('href="#why-us"', 'href="why-us.html"')
    content = content.replace('href="#pricing"', 'href="pricing.html"')
    content = content.replace('href="#contact"', 'href="enroll.html"')
    
    # 4. Extract sections
    hero = extract_section(content, '<!-- Hero Section -->', '<!-- About Section -->')
    about = extract_section(content, '<!-- About Section -->', '<!-- Courses Section -->')
    courses = extract_section(content, '<!-- Courses Section -->', '<!-- Why Choose Us -->')
    why_us = extract_section(content, '<!-- Why Choose Us -->', '<!-- Pricing Section -->')
    pricing = extract_section(content, '<!-- Pricing Section -->', '<!-- Testimonials Section -->')
    testimonials = extract_section(content, '<!-- Testimonials Section -->', '<!-- CTA & Contact Section -->')
    contact = extract_section(content, '<!-- CTA & Contact Section -->', '<!-- Footer -->')
    
    # Everything before hero is header
    header = content[:content.find('<!-- Hero Section -->')]
    # Everything from footer to end is footer
    footer = content[content.find('<!-- Footer -->'):]
    
    def add_padding(html_str):
        # Adds padding-top to sections not on homepage to avoid overlapping with fixed navbar
        return html_str.replace('class="about section"', 'class="about section" style="padding-top:150px;"') \
                       .replace('class="courses section bg-light"', 'class="courses section bg-light" style="padding-top:150px;"') \
                       .replace('class="why-us section"', 'class="why-us section" style="padding-top:150px;"') \
                       .replace('class="pricing section bg-light"', 'class="pricing section bg-light" style="padding-top:150px;"') \
                       .replace('class="contact section"', 'class="contact section" style="padding-top:150px;"')

    for file in files:
        if file == 'index.html':
            # Home page has Hero and About (user explicitly asked for "first and second pages, which indicate 'about our center' and where it says 'invest in knowledge...'")
            page_content = header + hero + about + footer
        elif file == 'about.html':
            page_content = header + add_padding(about) + footer
        elif file == 'courses.html':
            page_content = header + add_padding(courses) + footer
        elif file == 'why-us.html':
            page_content = header + add_padding(why_us) + footer
        elif file == 'pricing.html':
            # Include testimonials in pricing or maybe its own file? I'll put testimonials in pricing or just exclude it. Actually let's just make it pricing
            page_content = header + add_padding(pricing) + footer
        elif file == 'enroll.html':
            page_content = header + add_padding(contact) + footer
            
        with open(file, 'w', encoding='utf-8') as f:
            f.write(page_content)

process_file()
print("Successfully split and updated files!")
