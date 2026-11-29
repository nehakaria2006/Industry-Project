disk_use=85
thershold=80
if [ "$disk_use" -gt "$thershold" ]
then
	echo "Warning: Disk usage is at ${disk_use}%, which exceeds the thershold of ${thershold}%"
else
	echo "Disk usage is at ${disk_use}%, within the ${thershold}%."
fi
