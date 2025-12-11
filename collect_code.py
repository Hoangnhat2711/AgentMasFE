import os

output_file = 'project_code.txt'
ignore_dirs = ['node_modules', 'dist', '.git', '.vscode', 'terminals', '.cursor']
ignore_files = ['package-lock.json', '.DS_Store', 'project_code.txt', 'collect_code.py', 'terminals']

def collect_code():
    with open(output_file, 'w', encoding='utf-8') as outfile:
        # Write project structure
        outfile.write(f"Project Structure ({os.getcwd()}):\n")
        for root, dirs, files in os.walk('.'):
            # Filter directories
            dirs[:] = [d for d in dirs if d not in ignore_dirs]
            
            level = root.replace('.', '').count(os.sep)
            indent = ' ' * 4 * (level)
            if root != '.':
                outfile.write(f"{indent}{os.path.basename(root)}/\n")
            else:
                outfile.write(f"{os.path.basename(os.getcwd())}/\n")
                
            subindent = ' ' * 4 * (level + 1)
            for f in files:
                if f not in ignore_files and not f.endswith('.txt') and not f.startswith('.'):
                     outfile.write(f"{subindent}{f}\n")
        
        outfile.write("\n" + "="*50 + "\n\n")

        # Write file contents
        priority_files = ['index.tsx', 'App.tsx', 'index.html', '.env.local', 'metadata.json', 'index.css', 'README.md', 'types.ts', '.gitignore', 'package.json', 'constants.ts', 'tsconfig.json', 'vite.config.ts']
        
        # Files in components
        component_files = []
        for root, dirs, files in os.walk('components'):
             for file in files:
                 if file.endswith('.tsx'):
                     component_files.append(os.path.join(root, file))
        
        all_files_to_read = priority_files + component_files

        for file_path in all_files_to_read:
            if os.path.exists(file_path):
                try:
                    with open(file_path, 'r', encoding='utf-8') as infile:
                        content = infile.read()
                        outfile.write(f"File: {file_path}\n")
                        outfile.write("-" * 20 + "\n")
                        
                        # Add line numbers
                        lines = content.splitlines()
                        for i, line in enumerate(lines, 1):
                            outfile.write(f"{i:>4}|{line}\n")
                        
                        outfile.write("\n" + "="*50 + "\n\n")
                except Exception as e:
                    print(f"Error reading {file_path}: {e}")

if __name__ == "__main__":
    collect_code()
    print(f"Updated {output_file}")




