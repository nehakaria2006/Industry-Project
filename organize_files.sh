array=("file1.txt" "image.jpg" "presentation.pdf" "script.sh" "photo.jpg" "notes.txt")
for item in "${array[@]}"
do
	if [[ $item == *.txt ]] 
	then
		echo "Moving $item to Text_Files folder"
	elif [[ $item == *.jpg ]] 
	then
		echo "Moving $item to Images folder"
	elif [[ $item == *.pdf ]] 
	then
		echo "Moving $item to PDF_Files folder"
	elif [[ $item == *.sh ]] 
	then
		echo "Moving $item to Scripts folder"
	else
		echo "Unknown file type: $item"
	fi
done
