import { Form } from "antd";
import { SudokuSetting } from "../Sudoku/setting";

// 游戏分类设置: 数独 (其余上游游戏暂未迁移)
export const SettingGame = () => {

  return (
    <Form labelCol={{ span: 5 }} wrapperCol={{ span: 18  }} layout="horizontal"  style={{ maxWidth: 800 }}>
      <SudokuSetting />
    </Form>
  )
}
