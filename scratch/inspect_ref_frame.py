from PIL import Image

im = Image.open("scratch/ref_cabg_frame.png")
print("Size:", im.size)
# Crop the top-left area: x=0..600, y=0..200
crop_tl = im.crop((0, 0, 600, 200))
crop_tl.save("scratch/ref_cabg_top_left.png")
print("Saved scratch/ref_cabg_top_left.png")

# Also check top-right area
crop_tr = im.crop((1300, 0, 1920, 200))
crop_tr.save("scratch/ref_cabg_top_right.png")
print("Saved scratch/ref_cabg_top_right.png")
