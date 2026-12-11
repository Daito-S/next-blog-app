"use client";
import { cn } from "cn";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear } from "@fortawesome/free-solid-svg-icons";

const syncTask = (name: string) => {
  // なんらかの処理が実行されると仮定
  console.log(`同期処理 ${name} が完了しました`);
};

const heavySyncTask = (workload: number) => {
  // なんらかの重たい処理が実行されると仮定
  const startTime = Date.now();
  while (Date.now() - startTime < workload) {}
  const ret = Math.floor(Math.random() * 10);
  console.log("同期処理 heavySyncTask が完了しました");
  return ret;
};

const Page: React.FC = () => {
    const syncProcess = () => {
        console.log("関数 syncProcess を開始");
        syncTask("処理1");
        heavySyncTask(2000); // 実行完了に2000msかかる処理
        syncTask("処理2");
        syncTask("処理3");
        console.log("関数 syncProcess の最後に到達");
    };
}
// 以下、変更なし 