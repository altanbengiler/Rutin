package app.rutin.kisisel;
import android.service.quicksettings.TileService;
import android.content.Intent;
import android.os.Build;

public final class RutinTile extends TileService {
    @Override public void onClick(){
        if(Build.VERSION.SDK_INT>=34)startActivityAndCollapse(Agenda.launch(this,"today"));
        else startActivity(new Intent(this,MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
    }
}
