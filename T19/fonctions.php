

<?php 

function get_derniers_project(){
    $fichier = __DIR__ . '/data/project.json' ;
    if(!file_exists($fichier)){
        return [];
    }

    $contenu_json = file_get_contents($fichier);

    $project = json_decode($contenu_json , true);


    return is_array($project) ? $project : [] ;


};