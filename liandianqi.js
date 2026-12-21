

var strAll = ''; //显示的提示信息
function 执行点击程序() {

    for (let j = 1; j < 11; j++) {

        strAll = '点击第' + j + '次…\n' + strAll;
        ui.run(() => {
            window.txt1.setText(strAll);
        });

        for (let i = 0; i < 300; i++) {
            //点击位置(360, 750), 每次用时15毫秒
            press(random(260, 460), random(650, 850), 15);
        }
        sleep(6000);//等待收下按钮 
        click(360, 1180);//点击收下按钮
        sleep(2000);
    }
}


var window = floaty.window( //指定悬浮窗的布局, 创建并显示一个悬浮窗, 返回一个FloatyWindow对象
    //<frame w="130" weightSum="2" bg='#888888' alpha='0.7'>
    <vertical w="130" weightSum="2" bg='#888888' alpha='0.7'>
        <ScrollView>
            <vertical >
                <text id="txt1" textColor="green" w='*' h="60" ellipsize='marquee'> </text>
            </vertical>
        </ScrollView >

        <horizontal >
            <button id="开始" text="点10次" textColor="red" textStyle='bold' layout_weight="1" />
        </horizontal>
        <button id="action" text="拖动，点退" alpha='0.9' style="Widget.AppCompat.Button.Colored" />
    </vertical>
    //</frame >
);
window.setPosition(0.6 * device.width, 0.01 * device.height); //设置悬浮窗位置
setInterval(() => { }, 500);//用一个空的setInterval来实现悬浮窗在脚本停止运行时不会被自动关闭

// if (!new android.provider.Settings().canDrawOverlays(context)) {//是否有悬浮窗权限
//     toastLog("请开启悬浮窗权限");
//     var intent = new Intent();
//     intent.setAction("android.settings.action.MANAGE_OVERLAY_PERMISSION");//申请悬浮窗权限
//     activity.startActivityForResult(intent, 8000);
// }



var x = 0, y = 0;    //记录按键被按下时的触摸坐标
var windowX, windowY;//记录按键被按下时的悬浮窗位置
var downTime;        //记录按键被按下的时间以便判断长按等动作
window.action.setOnTouchListener(function (view, event) {
    switch (event.getAction()) {
        case event.ACTION_DOWN:
            x = event.getRawX();
            y = event.getRawY();
            windowX = window.getX();
            windowY = window.getY();
            downTime = new Date().getTime();
            return true;
        case event.ACTION_MOVE:
            //移动手指时调整悬浮窗位置
            window.setPosition(windowX + (event.getRawX() - x),
                windowY + (event.getRawY() - y));
            // //如果按下的时间超过1.5秒，则判断为长按，退出脚本
            // if (new Date().getTime() - downTime > 3500) {
            //     floaty.closeAll();
            //     engines.stopAll();
            //     exit();
            // }
            return true;
        case event.ACTION_UP:
            //手指弹起时如果偏移很小则判断为点击
            //如果按下、抬起的时间小于300毫秒，
            if ((Math.abs(event.getRawY() - y) < 5 && Math.abs(event.getRawX() - x) < 5)
                && (new Date().getTime() - downTime < 200)) {
                floaty.closeAll();
                engines.stopAll();
                threads.shutDownAll(); //停止所有通关start（）启动的线程
                exit();
            }
            return true;

    }
    sleep(10);
    return true;
});


window.开始.click(() => {

    let thread1 = threads.start(function () { //不开线程会出错：不能在ui线程执行阻塞操作，请使用setTimeout代替
        执行点击程序();
        thread1.interrupt(); //停止线程执行,一定要放在开启的程序中！不能放在执行完了的后面
    });
});

