import { useForm } from "react-hook-form";
import { useCreateTodo } from "../services/mutations/todo.mutations";

function CreateTodo() {
  const { register, handleSubmit, reset } = useForm();

  const { createTodo, loading, error, success } = useCreateTodo();

  const onSubmit = async (data) => {
    try {
      await createTodo(data);
      reset();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-200 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6"
      >
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Create Todo</h2>
          <p className="text-sm text-slate-500 mt-1">
            Add a new task to your list
          </p>
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-slate-700">
            User ID
          </label>
          <input
            type="number"
            {...register("userId", { required: true })}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            placeholder="e.g. 1"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-slate-700">
            Title
          </label>
          <input
            type="text"
            {...register("title", { required: true })}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            placeholder="What needs to be done?"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            {...register("completed")}
            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label className="text-sm text-slate-700">Completed</label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white font-medium py-2.5 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Creating..." : "Create Todo"}
        </button>

        {success && (
          <p className="text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            {success}
          </p>
        )}
        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}

export default CreateTodo;