import unittest
import os
import re

class TestFileReferences(unittest.TestCase):
    def test_file_existence_and_references(self):
        # Check if files exist
        self.assertTrue(os.path.exists('portfolio-website/index.html'))
        self.assertTrue(os.path.exists('portfolio-website/style.css'))
        self.assertTrue(os.path.exists('portfolio-website/script.js'))

        # Check for correct references in index.html
        with open('portfolio-website/index.html', 'r') as f:
            html_content = f.read()
            self.assertTrue(re.search(r'<link rel="stylesheet" href="style\.css">', html_content))
            self.assertTrue(re.search(r'<script src="script\.js"></script>', html_content))

if __name__ == '__main__':
    unittest.main()