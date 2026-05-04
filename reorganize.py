import os
import shutil

def move_frontend_files():
    # Create frontend directories
    os.makedirs("frontend", exist_ok=True)
    os.makedirs("frontend/src", exist_ok=True)

    # Files that belong to the frontend
    files_to_move = [
        "package.json", "package-lock.json", "vite.config.ts", 
        "tsconfig.json", "tsconfig.node.json", "index.html", 
        "Dockerfile", "nginx.conf"
    ]

    for f in files_to_move:
        if os.path.exists(f):
            shutil.move(f, f"frontend/{f}")
            print(f"Moved {f} -> frontend/")

    # Move src directory contents
    if os.path.exists("src"):
        for f in os.listdir("src"):
            shutil.move(os.path.join("src", f), os.path.join("frontend/src", f))
            print(f"Moved src/{f} -> frontend/src/")
        os.rmdir("src")

    # Move node_modules
    if os.path.exists("node_modules"):
        shutil.move("node_modules", "frontend/node_modules")
        print("Moved node_modules -> frontend/")

    print("\n✅ Successfully separated frontend files into the /frontend folder!")

if __name__ == "__main__":
    move_frontend_files()
