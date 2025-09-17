<?php
include "Index.html";

if(isset($_POST['btnDownload'])){
  $imgUrl = $_POST['url'];
  $imgPattren = "/\.(jpg|jpeg|png|gif|bmp)$/i";

  if(preg_match($imgPattren, $imgUrl)){
    $curl = curl_init($imgUrl);
    curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($curl, CURLOPT_FOLLOWLOCATION, true);
    curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, 0);
    curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, 0);

    $imageData = curl_exec($curl);

    if(curl_error($curl)){
      echo "cURL Error: " . curl_error($curl);
    } else{
      if($imageData !== false){
        $fileName = basename($imgUrl);

        $fileName = preg_replace('/[^a-zA-Z0-9-_\.]/', '_', $fileName);

        $filePath = "F:/pc/Download/" . $fileName;

        if(!is_dir("F:/pc/Download/")){
          echo "The Directory $filePath does not Exist or is not accessible.";
          exit;
        }

        file_put_contents($filePath, $imageData);
      }
    }
  }
}
?>