from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size, filename):
    # Create a new image with a gradient blue background
    img = Image.new('RGB', (size, size), color='#4285F4')
    draw = ImageDraw.Draw(img)
    
    # Add a white rounded rectangle background
    margin = size // 8
    draw.rounded_rectangle(
        [margin, margin, size - margin, size - margin],
        radius=size // 8,
        fill='white'
    )
    
    # Calculate text size and position
    if size == 128:
        font_size = 72
        text = "(#)"
    elif size == 48:
        font_size = 28
        text = "(#)"
    else:  # 16
        font_size = 10
        text = "#"
    
    # Try to use a system font, fallback to default
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", font_size)
    except:
        try:
            font = ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf", font_size)
        except:
            font = ImageFont.load_default()
    
    # Get text bounding box for centering
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    # Center the text
    x = (size - text_width) // 2 - bbox[0]
    y = (size - text_height) // 2 - bbox[1]
    
    # Draw the text in blue
    draw.text((x, y), text, fill='#4285F4', font=font)
    
    # Save the image
    img.save(filename, 'PNG')
    print(f"Created {filename} ({size}x{size})")

# Create all three icon sizes
create_icon(128, 'icon128.png')
create_icon(48, 'icon48.png')
create_icon(16, 'icon16.png')

print("\nAll icons created successfully!")


